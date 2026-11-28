import React, { createContext, useContext, useEffect, useMemo, useReducer, useState, useCallback } from 'react';
import { storeReducer, initialState, cartCount, cartTotal } from './storeReducer.js';

const STORAGE_KEY = 'marvel-app:store:v1';
const StoreContext = createContext(null);

function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialState;
    const parsed = JSON.parse(raw);
    return {
      favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
      cart: Array.isArray(parsed.cart) ? parsed.cart : [],
    };
  } catch (e) {
    return initialState;
  }
}

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(storeReducer, initialState, loadState);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      /* almacenamiento no disponible: seguimos en memoria */
    }
  }, [state]);

  const notify = useCallback((message, tone = 'info') => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((t) => [...t.slice(-3), { id, message, tone }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  }, []);

  const value = useMemo(() => {
    const isFavorite = (id) => state.favorites.some((f) => f.id === id);
    return {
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
  }, [state, toasts, notify]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore debe usarse dentro de <StoreProvider>');
  return ctx;
}
