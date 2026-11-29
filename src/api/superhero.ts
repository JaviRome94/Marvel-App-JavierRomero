// Personajes de Marvel desde la SuperHero API (https://github.com/akabab/superhero-api).
// Es un conjunto de datos abierto, sin clave, servido por la CDN de jsDelivr
// en una versión fija: rápido, gratuito y no cambia sin aviso.

import { FALLBACK_CHARACTERS } from '@/data/fallback';
import type { Alignment, CatalogFilters, CatalogPage, Character } from '@/types';
import { averagePower } from '@/utils/format';

const VERSION = '0.3.0';
const BASE_URL = `https://cdn.jsdelivr.net/gh/akabab/superhero-api@${VERSION}/api`;
const TIMEOUT_MS = 10000;

type RawHero = {
  id: number;
  name: string;
  powerstats: Record<keyof Character['powerstats'], number | null>;
  appearance: { race?: string | null; height?: string[] };
  biography: {
    fullName?: string;
    firstAppearance?: string;
    publisher?: string | null;
    alignment?: string;
  };
  work: { occupation?: string };
  connections: { groupAffiliation?: string };
  images: { xs: string; sm: string; md: string; lg: string };
};

/**
 * En el dataset, algunos personajes de Marvel tienen un alias en el campo "publisher"
 * en lugar de "Marvel Comics" (Thor, Deadpool, Venom, Visión, Jean Grey…).
 * Esta lista los recupera (revisada a mano para la versión 0.3.0).
 */
const MARVEL_ALIAS_IDS = new Set([
  24, 26, 30, 34, 40, 48, 130, 135, 157, 213, 247, 313, 356, 361, 379, 416, 442, 477, 517, 568, 577, 581, 590, 654, 659,
  672, 687, 689, 690, 693, 697, 707, 726,
]);

/** Personajes que aparecen primero al ordenar por relevancia. */
export const FEATURED = [
  'Spider-Man',
  'Iron Man',
  'Captain America',
  'Thor',
  'Black Widow',
  'Hulk',
  'Wolverine',
  'Black Panther',
  'Doctor Strange',
  'Scarlet Witch',
  'Captain Marvel',
  'Deadpool',
  'Thanos',
  'Loki',
  'Storm',
  'Star-Lord',
  'Groot',
  'Rocket Raccoon',
  'Gamora',
  'Magneto',
  'Venom',
  'Daredevil',
  'Vision',
  'Silver Surfer',
  'Doctor Doom',
  'Professor X',
  'Jean Grey',
  'Cyclops',
  'Gambit',
  'Rogue',
  'Moon Knight',
  'Hawkeye',
  'Ant-Man',
  'Nick Fury',
  'Luke Cage',
  'Jessica Jones',
  'Drax the Destroyer',
  'Mystique',
  'Ultron',
  'Green Goblin',
  'Spider-Gwen',
  'Falcon',
  'Winter Soldier',
  'She-Hulk',
  'Ghost Rider',
  'Punisher',
  'Blade',
  'Nightcrawler',
  'Hela',
  'Kingpin',
];
const FEATURED_RANK = new Map(FEATURED.map((name, i) => [name, i]));

export const isMarvel = (raw: Pick<RawHero, 'id' | 'biography'>) =>
  raw.biography.publisher === 'Marvel Comics' || MARVEL_ALIAS_IDS.has(raw.id);

/** El dataset usa "-" o "null" para los datos que no conoce. */
const clean = (value?: string | null) => {
  const v = (value ?? '').trim();
  return v === '-' || v === 'null' ? '' : v;
};

const toAlignment = (value?: string): Alignment => (value === 'good' || value === 'bad' ? value : 'neutral');

export function normalizeHero(raw: RawHero): Character {
  const p = raw.powerstats;
  const powerstats = {
    intelligence: p.intelligence ?? 0,
    strength: p.strength ?? 0,
    speed: p.speed ?? 0,
    durability: p.durability ?? 0,
    power: p.power ?? 0,
    combat: p.combat ?? 0,
  };
  const height = clean(raw.appearance.height?.[1]);
  return {
    id: `hero-${raw.id}`,
    kind: 'character',
    title: raw.name,
    description: '',
    image: raw.images.md,
    imageLarge: raw.images.lg,
    fullName: clean(raw.biography.fullName),
    alignment: toAlignment(raw.biography.alignment),
    powerstats,
    power: averagePower(powerstats),
    firstAppearance: clean(raw.biography.firstAppearance),
    affiliation: clean(raw.connections.groupAffiliation),
    occupation: clean(raw.work.occupation),
    race: clean(raw.appearance.race),
    height: height === '0 cm' ? '' : height,
    url: null,
  };
}

const byRelevance = (a: Character, b: Character) =>
  (FEATURED_RANK.get(a.title) ?? Infinity) - (FEATURED_RANK.get(b.title) ?? Infinity) || a.title.localeCompare(b.title);

const COMPARE = {
  relevance: byRelevance,
  title: (a: Character, b: Character) => a.title.localeCompare(b.title),
  power: (a: Character, b: Character) => b.power - a.power || byRelevance(a, b),
};

// El dataset completo (~900 KB) se descarga una sola vez por visita.
let roster: Promise<{ heroes: Character[]; source: 'api' | 'local' }> | null = null;

function loadRoster() {
  roster ??= fetch(`${BASE_URL}/all.json`, { signal: AbortSignal.timeout(TIMEOUT_MS) })
    .then((res) => {
      if (!res.ok) throw new Error(`SuperHero API ${res.status}`);
      return res.json() as Promise<RawHero[]>;
    })
    .then((all) => ({ heroes: all.filter(isMarvel).map(normalizeHero), source: 'api' as const }))
    .catch(() => {
      roster = null; // permite reintentar en la próxima visita a la pestaña
      return { heroes: FALLBACK_CHARACTERS, source: 'local' as const };
    });
  return roster;
}

/** Solo para tests: olvida el dataset descargado. */
export const resetRoster = () => {
  roster = null;
};

export async function fetchCharacters(
  search: string,
  offset: number,
  pageSize: number,
  { alignment = 'all', order = 'relevance' }: CatalogFilters = {},
): Promise<CatalogPage<Character>> {
  const { heroes, source } = await loadRoster();
  const q = search.trim().toLowerCase();
  const matches = heroes
    .filter((h) => alignment === 'all' || h.alignment === alignment)
    .filter((h) => !q || h.title.toLowerCase().includes(q) || h.fullName.toLowerCase().includes(q))
    .toSorted(COMPARE[order]);
  return { items: matches.slice(offset, offset + pageSize), total: matches.length, source };
}
