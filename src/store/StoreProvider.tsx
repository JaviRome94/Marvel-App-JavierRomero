import { useEffect, useReducer, useState, type ReactNode } from 'react';
import type { Toast, ToastTone } from '@/types';
import { StoreContext, type Store } from './context';
import { cartCount, cartTotal, initialState, storeReducer, type StoreState } from './storeReducer';

const STORAGE_KEY = 'marvel-app:store:v1';

function loadState(): StoreState {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null') as Partial<StoreState> | null;
    return {
      favorites: Array.isArray(parsed?.favorites) ? parsed.favorites : [],
      cart: Array.isArray(parsed?.cart) ? parsed.cart : [],
    };
  } catch {
    return initialState;
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(storeReducer, initialState, loadState);
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* almacenamiento no disponible: seguimos en memoria */
    }
  }, [state]);

  // Sin useMemo/useCallback: React Compiler memoriza automáticamente.
  const notify = (message: string, tone: ToastTone = 'info') => {
    const id = crypto.randomUUID();
    setToasts((t) => [...t.slice(-3), { id, message, tone }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  };

  const isFavorite = (id: string) => state.favorites.some((f) => f.id === id);

  const store: Store = {
    ...state,
    toasts,
    notify,
    cartCount: cartCount(state.cart),
    cartTotal: cartTotal(state.cart),
    isFavorite,
    inCart: (id) => state.cart.some((l) => l.item.id === id),
    toggleFavorite: (item) => {
      const was = isFavorite(item.id);
      dispatch({ type: 'TOGGLE_FAVORITE', item });
      notify(
        was ? `Quitaste «${item.title}» de favoritos` : `«${item.title}» ahora está en favoritos`,
        was ? 'info' : 'love',
      );
    },
    addToCart: (item) => {
      dispatch({ type: 'ADD_TO_CART', item });
      notify(`«${item.title}» añadido al carrito`, 'success');
    },
    setQty: (id, qty) => dispatch({ type: 'SET_QTY', id, qty }),
    removeFromCart: (id) => dispatch({ type: 'REMOVE_FROM_CART', id }),
    clearCart: () => dispatch({ type: 'CLEAR_CART' }),
  };

  // React 19: el contexto se usa directamente como proveedor.
  return <StoreContext value={store}>{children}</StoreContext>;
}
