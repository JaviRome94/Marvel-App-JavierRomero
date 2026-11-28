import { describe, it, expect } from 'vitest';
import { storeReducer, initialState, cartCount, cartTotal } from './storeReducer.js';

const comic = { id: 'c1', title: 'Amazing Fantasy #15', price: 4.99 };
const other = { id: 'c2', title: 'Fantastic Four #1', price: 3.5 };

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
