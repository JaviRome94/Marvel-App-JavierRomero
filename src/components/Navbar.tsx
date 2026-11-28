import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useStore } from '@/store/context';
import { useMediaQuery, useScrolledPast } from '@/hooks/useWindow';
import { CartIcon, CloseIcon, HeartIcon, MenuIcon, SearchIcon } from './Icons';

const LINKS = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#destacados', label: 'Destacados' },
  { href: '#catalogo', label: 'Catálogo' },
  { href: '#universo', label: 'Universo' },
];

type NavbarProps = {
  search: string;
  onSearch: (value: string) => void;
  onOpenDrawer: (tab: 'cart' | 'favorites') => void;
};

export function Navbar({ search, onSearch, onOpenDrawer }: NavbarProps) {
  const { favorites, cartCount } = useStore();
  const scrolled = useScrolledPast(40);
  const isMobile = useMediaQuery('(max-width: 640px)');
  const [menuOpen, setMenuOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Atajo: la tecla "/" enfoca el buscador.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = document.activeElement instanceof HTMLInputElement;
      if (e.key === '/' && !typing) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className='nav__inner'>
        <a href='#inicio' className='brand' aria-label='Marvel App, inicio'>
          <span className='brand__block'>MARVEL</span>
          <span className='brand__sub'>
            Comics
            <br />
            Vault
          </span>
        </a>

        <nav className={`nav__links ${menuOpen ? 'is-open' : ''}`} aria-label='Principal'>
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>

        <form className='search' onSubmit={submit} role='search'>
          <SearchIcon className='search__icon' />
          <input
            ref={inputRef}
            type='search'
            name='q'
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            placeholder={isMobile ? 'Buscar…' : 'Busca un héroe o un cómic…'}
            aria-label='Buscar'
          />
          {search ? (
            <button type='button' className='search__clear' onClick={() => onSearch('')} aria-label='Limpiar búsqueda'>
              <CloseIcon width={16} height={16} />
            </button>
          ) : (
            <kbd className='search__kbd'>/</kbd>
          )}
        </form>

        <div className='nav__actions'>
          <button
            type='button'
            className='icon-btn'
            onClick={() => onOpenDrawer('favorites')}
            aria-label={`Favoritos (${favorites.length})`}
          >
            <HeartIcon />
            {favorites.length > 0 && (
              <span key={favorites.length} className='badge'>
                {favorites.length}
              </span>
            )}
          </button>
          <button
            type='button'
            className='icon-btn'
            onClick={() => onOpenDrawer('cart')}
            aria-label={`Carrito (${cartCount})`}
          >
            {/* La key reinicia la animación cada vez que cambia la cantidad, sin efectos. */}
            <span key={cartCount} className={cartCount ? 'bump' : ''}>
              <CartIcon />
            </span>
            {cartCount > 0 && <span className='badge badge--gold'>{cartCount}</span>}
          </button>
          <button
            type='button'
            className='icon-btn nav__burger'
            onClick={() => setMenuOpen((o) => !o)}
            aria-label='Menú'
            aria-expanded={menuOpen}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
    </header>
  );
}
