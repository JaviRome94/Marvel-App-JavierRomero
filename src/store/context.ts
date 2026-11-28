import { createContext, use } from 'react';
import type { CartLine, CatalogItem, Comic, Toast, ToastTone } from '@/types';

export type Store = {
  favorites: CatalogItem[];
  cart: CartLine[];
  toasts: Toast[];
  cartCount: number;
  cartTotal: number;
  isFavorite: (id: string) => boolean;
  inCart: (id: string) => boolean;
  toggleFavorite: (item: CatalogItem) => void;
  addToCart: (item: Comic) => void;
  setQty: (id: string, qty: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  notify: (message: string, tone?: ToastTone) => void;
};

export const StoreContext = createContext<Store | null>(null);

/** Acceso al estado global. En React 19 `use()` reemplaza a `useContext()`. */
export function useStore() {
  const store = use(StoreContext);
  if (!store) throw new Error('useStore debe usarse dentro de <StoreProvider>');
  return store;
}
