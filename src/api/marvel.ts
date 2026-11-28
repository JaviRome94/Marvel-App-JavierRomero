// Cliente de la API pública de Marvel.
// Si la API no responde (clave vencida, red bloqueada, límite de peticiones…)
// la app cambia automáticamente a un catálogo local para no quedarse vacía.

import { FALLBACK_CHARACTERS, FALLBACK_COMICS } from '@/data/fallback';
import type { CatalogItem, CatalogKind, CatalogPage, Character, Comic } from '@/types';

const BASE_URL = 'https://gateway.marvel.com/v1/public';
const PUBLIC_KEY = import.meta.env.VITE_MARVEL_PUBLIC_KEY ?? '82ff1cf8cce6fd40740ff33e7c3e8fa4';
const TS = import.meta.env.VITE_MARVEL_TS ?? '1';
const HASH = import.meta.env.VITE_MARVEL_HASH ?? '701d1cfdf211c83a243c48151af87aee';
const TIMEOUT_MS = 8000;

export const PAGE_SIZE = 20;

// ---------- Tipos de la respuesta cruda ----------

type Thumbnail = { path: string; extension: string };
type Url = { type: string; url: string };
type ApiList<T> = { available?: number; items?: T[] };

export type RawComic = {
  id: number;
  title: string;
  description?: string | null;
  thumbnail?: Thumbnail;
  prices?: { type: string; price: number }[];
  dates?: { type: string; date: string }[];
  pageCount?: number;
  issueNumber?: number;
  series?: { name: string };
  creators?: ApiList<{ name: string; role: string }>;
  characters?: ApiList<{ name: string }>;
  urls?: Url[];
};

export type RawCharacter = {
  id: number;
  name: string;
  description?: string | null;
  thumbnail?: Thumbnail;
  comics?: ApiList<unknown>;
  series?: ApiList<unknown>;
  events?: ApiList<unknown>;
  urls?: Url[];
};

type ApiResponse<T> = { data: { total: number; results: T[] } };

// ---------- Normalización ----------

export function imageFrom(thumbnail?: Thumbnail): string | null {
  if (!thumbnail?.path || thumbnail.path.includes('image_not_available')) return null;
  return `${thumbnail.path.replace(/^http:/, 'https:')}.${thumbnail.extension}`;
}

const detailUrl = (urls?: Url[]) => urls?.find((u) => u.type === 'detail')?.url ?? null;

export function normalizeComic(raw: RawComic): Comic {
  const printPrice = raw.prices?.find((p) => p.type === 'printPrice')?.price ?? 0;
  const onSale = raw.dates?.find((d) => d.type === 'onsaleDate')?.date;
  const year = onSale ? new Date(onSale).getFullYear() : NaN;
  return {
    id: `comic-${raw.id}`,
    kind: 'comic',
    title: raw.title,
    description: raw.description ?? '',
    image: imageFrom(raw.thumbnail),
    price: printPrice > 0 ? printPrice : 3.99,
    pages: raw.pageCount || null,
    issue: raw.issueNumber || null,
    year: Number.isFinite(year) && year > 1900 ? year : null,
    series: raw.series?.name ?? '',
    creators: (raw.creators?.items ?? []).slice(0, 4).map(({ name, role }) => ({ name, role })),
    characters: (raw.characters?.items ?? []).slice(0, 6).map((c) => c.name),
    url: detailUrl(raw.urls),
  };
}

export function normalizeCharacter(raw: RawCharacter): Character {
  return {
    id: `char-${raw.id}`,
    kind: 'character',
    title: raw.name,
    description: raw.description ?? '',
    image: imageFrom(raw.thumbnail),
    comics: raw.comics?.available ?? 0,
    series: raw.series?.available ?? 0,
    events: raw.events?.available ?? 0,
    url: detailUrl(raw.urls),
  };
}

// ---------- Peticiones ----------

async function request<T>(path: string, params: Record<string, string | number | boolean | undefined>) {
  const query = new URLSearchParams({ ts: TS, apikey: PUBLIC_KEY, hash: HASH });
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== '') query.set(key, String(value));
  }
  const res = await fetch(`${BASE_URL}${path}?${query}`, { signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!res.ok) throw new Error(`Marvel API ${res.status}`);
  const json = (await res.json()) as ApiResponse<T>;
  return json.data;
}

function localPage(kind: CatalogKind, search: string, offset: number): CatalogPage {
  const source: CatalogItem[] = kind === 'comic' ? FALLBACK_COMICS : FALLBACK_CHARACTERS;
  const q = search.toLowerCase();
  const all = q
    ? source.filter((i) => i.title.toLowerCase().includes(q) || i.description.toLowerCase().includes(q))
    : source;
  return { items: all.slice(offset, offset + PAGE_SIZE), total: all.length, source: 'local' };
}

export async function fetchCatalog(kind: CatalogKind, search = '', offset = 0): Promise<CatalogPage> {
  try {
    if (kind === 'comic') {
      const data = await request<RawComic>('/comics', {
        format: 'comic',
        formatType: 'comic',
        noVariants: true,
        orderBy: '-onsaleDate',
        limit: PAGE_SIZE,
        offset,
        titleStartsWith: search,
      });
      return { items: data.results.map(normalizeComic), total: data.total, source: 'api' };
    }
    const data = await request<RawCharacter>('/characters', {
      orderBy: '-modified',
      limit: PAGE_SIZE,
      offset,
      nameStartsWith: search,
    });
    return { items: data.results.map(normalizeCharacter), total: data.total, source: 'api' };
  } catch {
    return localPage(kind, search, offset);
  }
}

// ---------- Caché para Suspense ----------
// `use(promise)` necesita recibir siempre la MISMA promesa para la misma petición,
// así que las guardamos en memoria por clave.

const cache = new Map<string, Promise<CatalogPage>>();

export function getCatalogPage(kind: CatalogKind, search: string, offset = 0) {
  const key = `${kind}|${search.toLowerCase()}|${offset}`;
  let promise = cache.get(key);
  if (!promise) {
    promise = fetchCatalog(kind, search, offset);
    cache.set(key, promise);
  }
  return promise;
}
