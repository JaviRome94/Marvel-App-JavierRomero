import { describe, expect, it } from 'vitest';
import type { Comic } from '@/types';
import { storeReducer, initialState, cartCount, cartTotal } from './storeReducer';

const make = (id: string, title: string, price: number): Comic => ({
  id,
  kind: 'comic',
  title,
  price,
  description: '',
  image: null,
  pages: null,
  issue: null,
  year: null,
  series: '',
  creators: [],
  characters: [],
  url: null,
});
const comic = make('c1', 'Amazing Fantasy #15', 4.99);
const other = make('c2', 'Fantastic Four #1', 3.5);

describe('storeReducer', () => {
  it('añade y quita favoritos', () => {
    const s1 = storeReducer(initialState, { type: 'TOGGLE_FAVORITE', item: comic });
    expect(s1.favorites).toHaveLength(1);
    const s2 = storeReducer(s1, { type: 'TOGGLE_FAVORITE', item: comic });
    expect(s2.favorites).toHaveLength(0);
  });

  it('suma cantidades al añadir el mismo cómic', () => {
    let s = storeReducer(initialState, { type: 'ADD_TO_CART', item: comic });
    s = storeReducer(s, { type: 'ADD_TO_CART', item: comic });
    s = storeReducer(s, { type: 'ADD_TO_CART', item: other });
    expect(s.cart).toHaveLength(2);
    expect(cartCount(s.cart)).toBe(3);
    expect(cartTotal(s.cart)).toBe(13.48);
  });

  it('elimina la línea cuando la cantidad llega a 0', () => {
    let s = storeReducer(initialState, { type: 'ADD_TO_CART', item: comic });
    s = storeReducer(s, { type: 'SET_QTY', id: 'c1', qty: 0 });
    expect(s.cart).toHaveLength(0);
  });

  it('vacía el carrito', () => {
    let s = storeReducer(initialState, { type: 'ADD_TO_CART', item: comic });
    s = storeReducer(s, { type: 'CLEAR_CART' });
    expect(s.cart).toEqual([]);
  });
});
