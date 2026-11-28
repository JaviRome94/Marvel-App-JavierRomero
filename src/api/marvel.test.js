import { describe, it, expect } from 'vitest';
import { imageFrom, normalizeComic, normalizeCharacter } from './marvel.js';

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
    expect(c.id).toBe('comic-1');
    expect(c.price).toBe(3.99);
    expect(c.year).toBe(2020);
    expect(c.creators[0].name).toBe('Stan Lee');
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
