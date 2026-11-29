import { describe, expect, it } from 'vitest';
import { averagePower, race } from './format';

describe('formato', () => {
  it('traduce razas compuestas y deja las desconocidas', () => {
    expect(race('Human / Radiation')).toBe('Humano / Radiación');
    expect(race('Kakarantharaian')).toBe('Kakarantharaian');
  });

  it('calcula el poder promedio', () => {
    expect(averagePower({ a: 90, b: 55, c: 67, d: 75, e: 74, f: 85 })).toBe(74);
  });
});
