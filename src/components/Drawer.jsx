import React, { useState } from 'react';
import Cover from './Cover.jsx';
import { useStore } from '../context/StoreContext.jsx';
import useLockBody from '../hooks/useLockBody.js';
import { money } from '../utils/format.js';
import { CloseIcon, HeartIcon, CartIcon, PlusIcon, MinusIcon, TrashIcon, CheckIcon } from './Icons.jsx';

const FREE_SHIPPING = 25;

export default function Drawer({ open, tab, onTab, onClose, onOpenItem }) {
  const store = useStore();
  const [done, setDone] = useState(false);
  useLockBody(open, onClose);

  const checkout = () => {
    setDone(true);
    store.clearCart();
    store.notify('¡Pedido confirmado! Tus cómics van en camino 🚀', 'success');
    setTimeout(() => setDone(false), 4000);
  };

  const missing = Math.max(0, FREE_SHIPPING - store.cartTotal);
  const progress = Math.min(100, (store.cartTotal / FREE_SHIPPING) * 100);

  return (
    <div className={`drawer ${open ? 'is-open' : ''}`} aria-hidden={!open}>
      <div className='drawer__backdrop' onClick={onClose} />
      <aside className='drawer__panel' role='dialog' aria-modal='true' aria-label='Tu colección'>
        <div className='drawer__head'>
          <div className='seg' role='tablist'>
            <button
              type='button'
              role='tab'
              aria-selected={tab === 'cart'}
              className={tab === 'cart' ? 'is-active' : ''}
              onClick={() => onTab('cart')}
            >
              <CartIcon width={16} height={16} /> Carrito <span>{store.cartCount}</span>
            </button>
            <button
              type='button'
              role='tab'
              aria-selected={tab === 'favorites'}
              className={tab === 'favorites' ? 'is-active' : ''}
              onClick={() => onTab('favorites')}
            >
              <HeartIcon width={16} height={16} /> Favoritos <span>{store.favorites.length}</span>
            </button>
          </div>
          <button type='button' className='round-btn' onClick={onClose} aria-label='Cerrar'>
            <CloseIcon />
          </button>
        </div>

        {tab === 'cart' ? (
          <>
            <div className='drawer__body'>
              {done && (
                <div className='empty empty--success'>
                  <span className='empty__icon'>
                    <CheckIcon width={30} height={30} />
                  </span>
                  <h3>¡Gracias por tu compra!</h3>
                  <p>Este es un proyecto demo: no se ha realizado ningún cobro.</p>
                </div>
              )}
              {!done && store.cart.length === 0 && (
                <div className='empty'>
                  <span className='empty__icon'>
                    <CartIcon width={30} height={30} />
                  </span>
                  <h3>Tu carrito está vacío</h3>
                  <p>Añade cómics desde el catálogo para empezar tu colección.</p>
                </div>
              )}
              {store.cart.length > 0 && (
                <>
                  <div className='ship'>
                    <p>
                      {missing > 0 ? (
                        <>
                          Te faltan <strong>{money(missing)}</strong> para el envío gratis
                        </>
                      ) : (
                        <>
                          ¡Tienes <strong>envío gratis</strong>! 🎉
                        </>
                      )}
                    </p>
                    <div className='ship__bar'>
                      <span style={{ width: `${progress}%` }} />
                    </div>
                  </div>
                  <ul className='lines'>
                    {store.cart.map(({ item, qty }) => (
                      <li className='line' key={item.id}>
                        <button
                          type='button'
                          className='line__thumb'
                          onClick={() => onOpenItem(item)}
                          aria-label={item.title}
                        >
                          <Cover item={item} />
                        </button>
                        <div className='line__info'>
                          <strong>{item.title}</strong>
                          <small>{money(item.price)} c/u</small>
                          <div className='stepper'>
                            <button type='button' onClick={() => store.setQty(item.id, qty - 1)} aria-label='Restar'>
                              <MinusIcon width={14} height={14} />
                            </button>
                            <span>{qty}</span>
                            <button type='button' onClick={() => store.setQty(item.id, qty + 1)} aria-label='Sumar'>
                              <PlusIcon width={14} height={14} />
                            </button>
                          </div>
                        </div>
                        <div className='line__end'>
                          <strong>{money(item.price * qty)}</strong>
                          <button
                            type='button'
                            className='line__del'
                            onClick={() => store.removeFromCart(item.id)}
                            aria-label='Eliminar'
                          >
                            <TrashIcon width={16} height={16} />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
            {store.cart.length > 0 && (
              <div className='drawer__foot'>
                <div className='total'>
                  <span>Total</span>
                  <strong>{money(store.cartTotal)}</strong>
                </div>
                <button type='button' className='btn btn--primary btn--block' onClick={checkout}>
                  Finalizar compra
                </button>
              </div>
            )}
          </>
        ) : (
          <div className='drawer__body'>
            {store.favorites.length === 0 ? (
              <div className='empty'>
                <span className='empty__icon'>
                  <HeartIcon width={30} height={30} />
                </span>
                <h3>Aún no tienes favoritos</h3>
                <p>Toca el corazón de cualquier cómic o personaje para guardarlo aquí.</p>
              </div>
            ) : (
              <ul className='fav-grid'>
                {store.favorites.map((item) => (
                  <li key={item.id} className='fav'>
                    <button type='button' className='fav__media' onClick={() => onOpenItem(item)}>
                      <Cover item={item} />
                    </button>
                    <div className='fav__row'>
                      <span title={item.title}>{item.title}</span>
                      <button type='button' onClick={() => store.toggleFavorite(item)} aria-label='Quitar de favoritos'>
                        <HeartIcon filled width={16} height={16} />
                      </button>
                    </div>
                    {item.kind === 'comic' && (
                      <button type='button' className='mini-btn mini-btn--block' onClick={() => store.addToCart(item)}>
                        <CartIcon width={14} height={14} /> {money(item.price)}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
