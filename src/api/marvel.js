// Cliente ligero para la API pública de Marvel.
// Si la API no responde (clave vencida, red bloqueada, límite de peticiones…)
// la app cambia automáticamente a un catálogo local para no quedarse vacía.

import { FALLBACK_COMICS, FALLBACK_CHARACTERS } from '../data/fallback.js';

const BASE_URL = 'https://gateway.marvel.com/v1/public';
const env = import.meta.env || {};

const PUBLIC_KEY = env.VITE_MARVEL_PUBLIC_KEY || '82ff1cf8cce6fd40740ff33e7c3e8fa4';
const TS = env.VITE_MARVEL_TS || '1';
const HASH = env.VITE_MARVEL_HASH || '701d1cfdf211c83a243c48151af87aee';

const TIMEOUT_MS = 8000;

function buildUrl(path, params = {}) {
  const query = new URLSearchParams({ ts: TS, apikey: PUBLIC_KEY, hash: HASH });
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') query.set(key, value);
  });
  return `${BASE_URL}${path}?${query.toString()}`;
}

async function request(path, params, signal) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  if (signal) signal.addEventListener('abort', () => controller.abort());
  try {
    const res = await fetch(buildUrl(path, params), { signal: controller.signal });
    if (!res.ok) throw new Error(`Marvel API ${res.status}`);
    const json = await res.json();
    return json.data;
  } finally {
    clearTimeout(timer);
  }
}

export function imageFrom(thumbnail) {
  if (!thumbnail || !thumbnail.path || thumbnail.path.includes('image_not_available')) return null;
  return `${thumbnail.path.replace(/^http:/, 'https:')}.${thumbnail.extension}`;
}

export function normalizeComic(raw) {
  const printPrice = (raw.prices || []).find((p) => p.type === 'printPrice');
  const onSale = (raw.dates || []).find((d) => d.type === 'onsaleDate');
  const year = onSale && onSale.date ? new Date(onSale.date).getFullYear() : null;
  return {
    id: `comic-${raw.id}`,
    kind: 'comic',
    title: raw.title,
    description: raw.description || '',
    image: imageFrom(raw.thumbnail),
    price: printPrice && printPrice.price > 0 ? printPrice.price : 3.99,
    pages: raw.pageCount || null,
    issue: raw.issueNumber || null,
    year: Number.isFinite(year) && year > 1900 ? year : null,
    series: raw.series ? raw.series.name : '',
    creators: ((raw.creators && raw.creators.items) || []).slice(0, 4).map((c) => ({ name: c.name, role: c.role })),
    characters: ((raw.characters && raw.characters.items) || []).slice(0, 6).map((c) => c.name),
    url: ((raw.urls || []).find((u) => u.type === 'detail') || {}).url || null,
  };
}

export function normalizeCharacter(raw) {
  return {
    id: `char-${raw.id}`,
    kind: 'character',
    title: raw.name,
    description: raw.description || '',
    image: imageFrom(raw.thumbnail),
    comics: raw.comics ? raw.comics.available : 0,
    series: raw.series ? raw.series.available : 0,
    events: raw.events ? raw.events.available : 0,
    url: ((raw.urls || []).find((u) => u.type === 'detail') || {}).url || null,
  };
}

function filterLocal(items, search) {
  if (!search) return items;
  const q = search.toLowerCase();
  return items.filter((i) => i.title.toLowerCase().includes(q) || (i.description || '').toLowerCase().includes(q));
}

export const PAGE_SIZE = 20;

/**
 * Obtiene cómics o personajes. Devuelve { items, total, source }
 * donde source es 'api' o 'local'.
 */
export async function fetchCatalog({ kind, offset = 0, search = '', signal }) {
  const isComic = kind === 'comic';
  try {
    const data = await request(
      isComic ? '/comics' : '/characters',
      isComic
        ? {
            format: 'comic',
            formatType: 'comic',
            noVariants: true,
            orderBy: '-onsaleDate',
            limit: PAGE_SIZE,
            offset,
            titleStartsWith: search,
          }
        : { orderBy: '-modified', limit: PAGE_SIZE, offset, nameStartsWith: search },
      signal,
    );
    return {
      items: data.results.map(isComic ? normalizeComic : normalizeCharacter),
      total: data.total,
      source: 'api',
    };
  } catch (error) {
    if (signal && signal.aborted) throw error;
    const all = filterLocal(isComic ? FALLBACK_COMICS : FALLBACK_CHARACTERS, search);
    return { items: all.slice(offset, offset + PAGE_SIZE), total: all.length, source: 'local' };
  }
}
