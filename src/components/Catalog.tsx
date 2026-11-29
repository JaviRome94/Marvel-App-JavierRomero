import { Suspense, use, useState, useTransition } from 'react';
import { getCatalogPage, PAGE_SIZE } from '@/api/marvel';
import type { Alignment, CatalogFilters, CatalogItem, CatalogKind, CharacterOrder } from '@/types';
import { ComicCard, GridSkeleton, SkeletonCard } from './ComicCard';
import { BookIcon, MaskIcon, SearchIcon } from './Icons';

type ComicSort = 'relevance' | 'title' | 'newest' | 'oldest' | 'cheap';

// Los cómics se ordenan en el navegador; los personajes, al pedirlos (el dataset es completo).
const COMIC_SORTS: Record<ComicSort, { label: string; compare?: (a: CatalogItem, b: CatalogItem) => number }> = {
  relevance: { label: 'Relevancia' },
  title: { label: 'Título A–Z', compare: (a, b) => a.title.localeCompare(b.title) },
  newest: { label: 'Más recientes', compare: (a, b) => year(b) - year(a) },
  oldest: { label: 'Más antiguos', compare: (a, b) => (year(a) || 9999) - (year(b) || 9999) },
  cheap: { label: 'Precio: menor', compare: (a, b) => price(a) - price(b) },
};

const CHARACTER_SORTS: Record<CharacterOrder, string> = {
  relevance: 'Más populares',
  power: 'Más poderosos',
  title: 'Nombre A–Z',
};

const ALIGNMENTS: { value: Alignment | 'all'; label: string }[] = [
  { value: 'all', label: 'Todos' },
  { value: 'good', label: 'Héroes' },
  { value: 'bad', label: 'Villanos' },
  { value: 'neutral', label: 'Neutrales' },
];

const year = (i: CatalogItem) => (i.kind === 'comic' ? (i.year ?? 0) : 0);
const price = (i: CatalogItem) => (i.kind === 'comic' ? i.price : 0);

type CatalogProps = { search: string; onClearSearch: () => void; onOpen: (item: CatalogItem) => void };

export function Catalog({ search, onClearSearch, onOpen }: CatalogProps) {
  const [kind, setKind] = useState<CatalogKind>('comic');
  const [comicSort, setComicSort] = useState<ComicSort>('relevance');
  const [order, setOrder] = useState<CharacterOrder>('relevance');
  const [alignment, setAlignment] = useState<Alignment | 'all'>('all');

  const filters: CatalogFilters = kind === 'character' ? { alignment, order } : {};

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
              onClick={() => setKind('comic')}
            >
              <BookIcon width={16} height={16} /> Cómics
            </button>
            <button
              type='button'
              role='tab'
              aria-selected={kind === 'character'}
              className={kind === 'character' ? 'is-active' : ''}
              onClick={() => setKind('character')}
            >
              <MaskIcon width={16} height={16} /> Personajes
            </button>
          </div>
          <label className='select'>
            <span className='sr-only'>Ordenar por</span>
            {kind === 'comic' ? (
              <select value={comicSort} onChange={(e) => setComicSort(e.target.value as ComicSort)}>
                {(Object.keys(COMIC_SORTS) as ComicSort[]).map((k) => (
                  <option key={k} value={k}>
                    {COMIC_SORTS[k].label}
                  </option>
                ))}
              </select>
            ) : (
              <select value={order} onChange={(e) => setOrder(e.target.value as CharacterOrder)}>
                {(Object.keys(CHARACTER_SORTS) as CharacterOrder[]).map((k) => (
                  <option key={k} value={k}>
                    {CHARACTER_SORTS[k]}
                  </option>
                ))}
              </select>
            )}
          </label>
        </div>

        {kind === 'character' && (
          <div className='chips chips--filter' role='group' aria-label='Filtrar por bando'>
            {ALIGNMENTS.map((a) => (
              <button
                type='button'
                key={a.value}
                className={`chip chip--${a.value} ${alignment === a.value ? 'is-active' : ''}`}
                aria-pressed={alignment === a.value}
                onClick={() => setAlignment(a.value)}
              >
                {a.label}
              </button>
            ))}
          </div>
        )}

        {/* La key reinicia la paginación y muestra el skeleton al cambiar pestaña, búsqueda o filtros. */}
        <Suspense
          key={`${kind}:${search}:${filters.alignment ?? ''}:${filters.order ?? ''}`}
          fallback={<GridSkeleton />}
        >
          <CatalogResults
            kind={kind}
            search={search}
            filters={filters}
            compare={kind === 'comic' ? COMIC_SORTS[comicSort].compare : undefined}
            onOpen={onOpen}
            onClearSearch={onClearSearch}
          />
        </Suspense>
      </div>
    </section>
  );
}

type ResultsProps = {
  kind: CatalogKind;
  search: string;
  filters: CatalogFilters;
  compare?: (a: CatalogItem, b: CatalogItem) => number;
} & Omit<CatalogProps, 'search'>;

const SOURCE_LABEL = {
  comic: { api: 'API de Marvel en vivo', local: 'Catálogo offline' },
  character: { api: 'SuperHero API en vivo', local: 'Personajes offline' },
};

function CatalogResults({ kind, search, filters, compare, onOpen, onClearSearch }: ResultsProps) {
  const [pageCount, setPageCount] = useState(1);
  const [isPending, startTransition] = useTransition();

  // `use()` puede llamarse dentro de un bucle: cada página es una promesa en caché.
  const pages = Array.from({ length: pageCount }, (_, i) => use(getCatalogPage(kind, search, i * PAGE_SIZE, filters)));
  const first = pages[0]!;
  const items = [...new Map(pages.flatMap((p) => p.items).map((i) => [i.id, i])).values()];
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
          title={first.source === 'api' ? 'Datos en vivo' : 'La API no respondió: mostrando datos guardados en la app'}
        >
          <span className='status__dot' /> {SOURCE_LABEL[kind][first.source]}
        </span>
      </div>

      {sorted.length === 0 ? (
        <div className='empty empty--wide'>
          <span className='empty__icon'>
            <SearchIcon width={30} height={30} />
          </span>
          <h3>Ningún héroe responde a esa llamada</h3>
          <p>Prueba con otro nombre, por ejemplo «Spider», «Iron» o «X-Men».</p>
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
