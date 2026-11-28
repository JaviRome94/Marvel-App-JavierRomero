// Lógica pura del carrito y favoritos (fácil de testear).
import type { CartLine, CatalogItem, Comic } from '@/types';

export type StoreState = { favorites: CatalogItem[]; cart: CartLine[] };

export type StoreAction =
  | { type: 'TOGGLE_FAVORITE'; item: CatalogItem }
  | { type: 'ADD_TO_CART'; item: Comic }
  | { type: 'SET_QTY'; id: string; qty: number }
  | { type: 'REMOVE_FROM_CART'; id: string }
  | { type: 'CLEAR_CART' };

export const initialState: StoreState = { favorites: [], cart: [] };

export function storeReducer(state: StoreState, action: StoreAction): StoreState {
  switch (action.type) {
    case 'TOGGLE_FAVORITE': {
      const exists = state.favorites.some((f) => f.id === action.item.id);
      return {
        ...state,
        favorites: exists ? state.favorites.filter((f) => f.id !== action.item.id) : [action.item, ...state.favorites],
      };
    }
    case 'ADD_TO_CART': {
      const exists = state.cart.some((l) => l.item.id === action.item.id);
      return {
        ...state,
        cart: exists
          ? state.cart.map((l) => (l.item.id === action.item.id ? { ...l, qty: l.qty + 1 } : l))
          : [...state.cart, { item: action.item, qty: 1 }],
      };
    }
    case 'SET_QTY':
      return action.qty <= 0
        ? { ...state, cart: state.cart.filter((l) => l.item.id !== action.id) }
        : { ...state, cart: state.cart.map((l) => (l.item.id === action.id ? { ...l, qty: action.qty } : l)) };
    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter((l) => l.item.id !== action.id) };
    case 'CLEAR_CART':
      return { ...state, cart: [] };
  }
}

export const cartCount = (cart: CartLine[]) => cart.reduce((n, l) => n + l.qty, 0);
export const cartTotal = (cart: CartLine[]) =>
  Math.round(cart.reduce((sum, l) => sum + l.qty * l.item.price, 0) * 100) / 100;
