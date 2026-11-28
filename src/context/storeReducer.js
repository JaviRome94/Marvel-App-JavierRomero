// Lógica pura del carrito y favoritos (fácil de testear).

export const initialState = { favorites: [], cart: [] };

export function storeReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_FAVORITE': {
      const exists = state.favorites.some((f) => f.id === action.item.id);
      return {
        ...state,
        favorites: exists ? state.favorites.filter((f) => f.id !== action.item.id) : [action.item, ...state.favorites],
      };
    }
    case 'ADD_TO_CART': {
      const line = state.cart.find((l) => l.item.id === action.item.id);
      return {
        ...state,
        cart: line
          ? state.cart.map((l) => (l.item.id === action.item.id ? { ...l, qty: l.qty + 1 } : l))
          : [...state.cart, { item: action.item, qty: 1 }],
      };
    }
    case 'SET_QTY': {
      if (action.qty <= 0) return { ...state, cart: state.cart.filter((l) => l.item.id !== action.id) };
      return { ...state, cart: state.cart.map((l) => (l.item.id === action.id ? { ...l, qty: action.qty } : l)) };
    }
    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter((l) => l.item.id !== action.id) };
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    default:
      return state;
  }
}

export const cartCount = (cart) => cart.reduce((n, l) => n + l.qty, 0);
export const cartTotal = (cart) =>
  Math.round(cart.reduce((sum, l) => sum + l.qty * (l.item.price || 0), 0) * 100) / 100;
