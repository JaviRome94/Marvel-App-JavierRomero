import React, { useEffect, useRef, useState } from 'react';
import { useStore } from '../context/StoreContext.jsx';
import { SearchIcon, HeartIcon, CartIcon, CloseIcon, MenuIcon } from './Icons.jsx';

const LINKS = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#destacados', label: 'Destacados' },
  { href: '#catalogo', label: 'Catálogo' },
  { href: '#universo', label: 'Universo' },
];

export default function Navbar({ search, onSearch, onOpenDrawer }) {
  const { favorites, cartCount } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [bump, setBump] = useState(false);
  const [compact, setCompact] = useState(() => window.matchMedia('(max-width: 640px)').matches);
  const inputRef = useRef(null);
  const prevCount = useRef(cartCount);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 640px)');
    const onChange = (e) => setCompact(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Animación del icono del carrito cuando cambia la cantidad.
  useEffect(() => {
    if (cartCount > prevCount.current) {
      setBump(true);
      const t = setTimeout(() => setBump(false), 450);
      prevCount.current = cartCount;
      return () => clearTimeout(t);
    }
    prevCount.current = cartCount;
    return undefined;
  }, [cartCount]);

  // Atajo: tecla "/" enfoca el buscador.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === '/' && document.activeElement.tagName !== 'INPUT') {
        e.preventDefault();
        inputRef.current.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const submit = (e) => {
    e.preventDefault();
    document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' });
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
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            placeholder={compact ? 'Buscar…' : 'Busca un héroe o un cómic…'}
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
            {favorites.length > 0 && <span className='badge'>{favorites.length}</span>}
          </button>
          <button
            type='button'
            className={`icon-btn ${bump ? 'is-bump' : ''}`}
            onClick={() => onOpenDrawer('cart')}
            aria-label={`Carrito (${cartCount})`}
          >
            <CartIcon />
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
