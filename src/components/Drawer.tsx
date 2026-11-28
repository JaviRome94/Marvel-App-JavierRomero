import { Activity, useState, useTransition, type ReactNode } from 'react';
import { useDialog } from '@/hooks/useDialog';
import { useStore } from '@/store/context';
import type { CatalogItem } from '@/types';
import { money, wait } from '@/utils/format';
import { Cover } from './Cover';
import { CartIcon, CheckIcon, CloseIcon, HeartIcon, MinusIcon, PlusIcon, TrashIcon } from './Icons';

export type DrawerTab = 'cart' | 'favorites';
const FREE_SHIPPING = 25;

type DrawerProps = {
  open: boolean;
  tab: DrawerTab;
  onTab: (tab: DrawerTab) => void;
  onClose: () => void;
  onOpenItem: (item: CatalogItem) => void;
};

/** Panel lateral sobre <dialog>. <Activity> conserva el estado y scroll de la pestaña oculta. */
export function Drawer({ open, tab, onTab, onClose, onOpenItem }: DrawerProps) {
  const { cartCount, favorites } = useStore();
  const { ref, onBackdropClick } = useDialog(open, onClose);

  return (
    <dialog ref={ref} className='drawer' onClick={onBackdropClick} aria-label='Tu colección'>
      <div className='drawer__panel'>
        <div className='drawer__head'>
          <div className='seg' role='tablist'>
            <button
              type='button'
              role='tab'
              aria-selected={tab === 'cart'}
              className={tab === 'cart' ? 'is-active' : ''}
              onClick={() => onTab('cart')}
            >
              <CartIcon width={16} height={16} /> Carrito <span>{cartCount}</span>
            </button>
            <button
              type='button'
              role='tab'
              aria-selected={tab === 'favorites'}
              className={tab === 'favorites' ? 'is-active' : ''}
              onClick={() => onTab('favorites')}
            >
              <HeartIcon width={16} height={16} /> Favoritos <span>{favorites.length}</span>
            </button>
          </div>
          <button type='button' className='round-btn' onClick={onClose} aria-label='Cerrar'>
            <CloseIcon />
          </button>
        </div>

        <Activity mode={tab === 'cart' ? 'visible' : 'hidden'}>
          <CartPanel onOpenItem={onOpenItem} />
        </Activity>
        <Activity mode={tab === 'favorites' ? 'visible' : 'hidden'}>
          <FavoritesPanel onOpenItem={onOpenItem} />
        </Activity>
      </div>
    </dialog>
  );
}

function Empty({
  icon,
  title,
  text,
  success = false,
}: {
  icon: ReactNode;
  title: string;
  text: string;
  success?: boolean;
}) {
  return (
    <div className={`empty ${success ? 'empty--success' : ''}`}>
      <span className='empty__icon'>{icon}</span>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

function CartPanel({ onOpenItem }: Pick<DrawerProps, 'onOpenItem'>) {
  const store = useStore();
  const [done, setDone] = useState(false);
  const [isPending, startTransition] = useTransition();

  // Acción asíncrona dentro de una transición (React 19): isPending dura todo el await.
  const checkout = () =>
    startTransition(async () => {
      await wait(900);
      startTransition(() => {
        store.clearCart();
        setDone(true);
      });
      store.notify('¡Pedido confirmado! Tus cómics van en camino 🚀', 'success');
    });

  const missing = Math.max(0, FREE_SHIPPING - store.cartTotal);
  const progress = Math.min(100, (store.cartTotal / FREE_SHIPPING) * 100);

  if (store.cart.length === 0) {
    return (
      <div className='drawer__body'>
        {done ? (
          <Empty
            success
            icon={<CheckIcon width={30} height={30} />}
            title='¡Gracias por tu compra!'
            text='Este es un proyecto demo: no se ha realizado ningún cobro.'
          />
        ) : (
          <Empty
            icon={<CartIcon width={30} height={30} />}
            title='Tu carrito está vacío'
            text='Añade cómics desde el catálogo para empezar tu colección.'
          />
        )}
      </div>
    );
  }

  return (
    <>
      <div className='drawer__body'>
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
              <button type='button' className='line__thumb' onClick={() => onOpenItem(item)} aria-label={item.title}>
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
      </div>
      <div className='drawer__foot'>
        <div className='total'>
          <span>Total</span>
          <strong>{money(store.cartTotal)}</strong>
        </div>
        <button type='button' className='btn btn--primary btn--block' onClick={checkout} disabled={isPending}>
          {isPending ? 'Procesando pedido…' : 'Finalizar compra'}
        </button>
      </div>
    </>
  );
}

function FavoritesPanel({ onOpenItem }: Pick<DrawerProps, 'onOpenItem'>) {
  const { favorites, toggleFavorite, addToCart } = useStore();

  return (
    <div className='drawer__body'>
      {favorites.length === 0 ? (
        <Empty
          icon={<HeartIcon width={30} height={30} />}
          title='Aún no tienes favoritos'
          text='Toca el corazón de cualquier cómic o personaje para guardarlo aquí.'
        />
      ) : (
        <ul className='fav-grid'>
          {favorites.map((item) => (
            <li key={item.id} className='fav'>
              <button type='button' className='fav__media' onClick={() => onOpenItem(item)}>
                <Cover item={item} />
              </button>
              <div className='fav__row'>
                <span title={item.title}>{item.title}</span>
                <button type='button' onClick={() => toggleFavorite(item)} aria-label='Quitar de favoritos'>
                  <HeartIcon filled width={16} height={16} />
                </button>
              </div>
              {item.kind === 'comic' && (
                <button type='button' className='mini-btn mini-btn--block' onClick={() => addToCart(item)}>
                  <CartIcon width={14} height={14} /> {money(item.price)}
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
