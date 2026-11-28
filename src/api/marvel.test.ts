import { describe, expect, it, vi } from 'vitest';
import { getCatalogPage, imageFrom, normalizeCharacter, normalizeComic } from './marvel';

describe('normalización de la API', () => {
  it('descarta imágenes no disponibles y fuerza https', () => {
    expect(
      imageFrom({ path: 'http://i.annihil.us/u/prod/marvel/i/mg/b/40/image_not_available', extension: 'jpg' }),
    ).toBeNull();
    expect(imageFrom({ path: 'http://i.annihil.us/u/prod/x', extension: 'jpg' })).toBe(
      'https://i.annihil.us/u/prod/x.jpg',
    );
  });

  it('normaliza un cómic con precio por defecto', () => {
    const c = normalizeComic({
      id: 1,
      title: 'Test #1',
      prices: [{ type: 'printPrice', price: 0 }],
      dates: [{ type: 'onsaleDate', date: '2020-05-01T00:00:00-0400' }],
      thumbnail: { path: 'http://x/y', extension: 'jpg' },
      creators: { items: [{ name: 'Stan Lee', role: 'writer' }] },
    });
    expect(c).toMatchObject({ id: 'comic-1', price: 3.99, year: 2020 });
    expect(c.creators[0]?.name).toBe('Stan Lee');
  });

  it('normaliza un personaje', () => {
    const p = normalizeCharacter({
      id: 7,
      name: 'Thor',
      comics: { available: 10 },
      series: { available: 2 },
      events: { available: 1 },
    });
    expect(p).toMatchObject({ id: 'char-7', title: 'Thor', comics: 10, kind: 'character' });
  });
});

describe('caché del catálogo', () => {
  it('devuelve la misma promesa para la misma petición (requisito de use())', () => {
    expect(getCatalogPage('comic', 'spider', 0)).toBe(getCatalogPage('comic', 'Spider', 0));
  });

  it('usa el catálogo local si la API falla', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
    const page = await getCatalogPage('comic', 'avengers', 0);
    expect(page.source).toBe('local');
    expect(page.items[0]?.title).toBe('The Avengers #1');
    vi.unstubAllGlobals();
  });
});
