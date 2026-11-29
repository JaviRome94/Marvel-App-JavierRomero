import { afterEach, describe, expect, it, vi } from 'vitest';
import { fetchCharacters, isMarvel, normalizeHero, resetRoster } from './superhero';

const raw = (id: number, name: string, extra: { publisher?: string; alignment?: string; strength?: number } = {}) => ({
  id,
  name,
  powerstats: { intelligence: 50, strength: extra.strength ?? 50, speed: 50, durability: 50, power: 50, combat: 50 },
  appearance: { race: 'Human', height: ["5'10", '178 cm'] },
  biography: {
    fullName: `${name} Real`,
    firstAppearance: '-',
    publisher: extra.publisher ?? 'Marvel Comics',
    alignment: extra.alignment ?? 'good',
  },
  work: { occupation: 'Hero' },
  connections: { groupAffiliation: 'null' },
  images: { xs: 'xs.jpg', sm: 'sm.jpg', md: `md-${id}.jpg`, lg: `lg-${id}.jpg` },
});

const DATASET = [
  raw(1, 'A-Bomb', { strength: 100 }),
  raw(620, 'Spider-Man'),
  raw(659, 'Thor', { publisher: 'Rune King Thor' }), // alias en vez de editorial
  raw(70, 'Batman', { publisher: 'DC Comics' }),
  raw(655, 'Thanos', { alignment: 'bad', strength: 100 }),
];

const mockFetch = (impl: () => Promise<unknown>) => vi.stubGlobal('fetch', vi.fn(impl));

afterEach(() => {
  vi.unstubAllGlobals();
  resetRoster();
});

describe('SuperHero API', () => {
  it('reconoce personajes de Marvel aunque el campo editorial traiga un alias', () => {
    expect(isMarvel(raw(659, 'Thor', { publisher: 'Rune King Thor' }))).toBe(true);
    expect(isMarvel(raw(70, 'Batman', { publisher: 'DC Comics' }))).toBe(false);
  });

  it('normaliza un personaje y limpia los valores vacíos', () => {
    const hero = normalizeHero(raw(620, 'Spider-Man'));
    expect(hero).toMatchObject({
      id: 'hero-620',
      kind: 'character',
      image: 'md-620.jpg',
      imageLarge: 'lg-620.jpg',
      power: 50,
      height: '178 cm',
      firstAppearance: '',
      affiliation: '',
    });
  });

  it('filtra Marvel, pone a los destacados primero y busca por nombre', async () => {
    mockFetch(async () => ({ ok: true, json: async () => DATASET }));
    const page = await fetchCharacters('', 0, 20);
    expect(page.source).toBe('api');
    expect(page.items.map((h) => h.title)).toEqual(['Spider-Man', 'Thor', 'Thanos', 'A-Bomb']);

    const search = await fetchCharacters('spider', 0, 20);
    expect(search.items.map((h) => h.title)).toEqual(['Spider-Man']);
  });

  it('filtra por bando y ordena por poder', async () => {
    mockFetch(async () => ({ ok: true, json: async () => DATASET }));
    const villains = await fetchCharacters('', 0, 20, { alignment: 'bad' });
    expect(villains.items.map((h) => h.title)).toEqual(['Thanos']);

    const strongest = await fetchCharacters('', 0, 20, { order: 'power' });
    expect(strongest.items[0]?.title).toBe('Thanos');
  });

  it('usa los personajes locales si la API falla', async () => {
    mockFetch(async () => {
      throw new Error('offline');
    });
    const page = await fetchCharacters('', 0, 20);
    expect(page.source).toBe('local');
    expect(page.items[0]?.title).toBe('Spider-Man');
  });
});
