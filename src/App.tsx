import { Suspense, useState } from 'react';
import { preconnect } from 'react-dom';
import { BackToTop } from '@/components/BackToTop';
import { Catalog } from '@/components/Catalog';
import { DetailModal } from '@/components/DetailModal';
import { Drawer, type DrawerTab } from '@/components/Drawer';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/Hero';
import { Marquee } from '@/components/Marquee';
import { Navbar } from '@/components/Navbar';
import { Newsletter } from '@/components/Newsletter';
import { Spotlight, SpotlightSkeleton } from '@/components/Spotlight';
import { Toasts } from '@/components/Toasts';
import { Universe } from '@/components/Universe';
import { useDebounce } from '@/hooks/useDebounce';
import { useStore } from '@/store/context';
import { StoreProvider } from '@/store/StoreProvider';
import type { CatalogItem } from '@/types';

function Page() {
  const { cartCount } = useStore();
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search.trim(), 450);
  const [selected, setSelected] = useState<CatalogItem | null>(null);
  const [drawer, setDrawer] = useState<{ open: boolean; tab: DrawerTab }>({ open: false, tab: 'cart' });

  // React 19: pistas de recursos declarativas desde cualquier componente.
  preconnect('https://gateway.marvel.com');
  preconnect('https://i.annihil.us');
  preconnect('https://cdn.jsdelivr.net');

  const closeDrawer = () => setDrawer((d) => ({ ...d, open: false }));

  const onTeam = (query: string) => {
    setSearch(query);
    document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
  };

  const title = selected
    ? `${selected.title} · Marvel App`
    : `${cartCount ? `(${cartCount}) ` : ''}Marvel App · Universo de cómics`;

  return (
    <>
      {/* React 19 eleva <title> al <head> automáticamente. */}
      <title>{title}</title>

      <Navbar search={search} onSearch={setSearch} onOpenDrawer={(tab) => setDrawer({ open: true, tab })} />
      <main>
        <Hero />
        <Marquee />
        <Suspense fallback={<SpotlightSkeleton />}>
          <Spotlight onOpen={setSelected} />
        </Suspense>
        <Catalog search={debouncedSearch} onClearSearch={() => setSearch('')} onOpen={setSelected} />
        <Marquee reverse />
        <Universe onOpen={setSelected} onTeam={onTeam} />
        <Newsletter />
      </main>
      <Footer />

      <Drawer
        open={drawer.open}
        tab={drawer.tab}
        onTab={(tab) => setDrawer({ open: true, tab })}
        onClose={closeDrawer}
        onOpenItem={(item) => {
          closeDrawer();
          setSelected(item);
        }}
      />
      <DetailModal item={selected} onClose={() => setSelected(null)} />
      <Toasts />
      <BackToTop />
    </>
  );
}

export function App() {
  return (
    <StoreProvider>
      <Page />
    </StoreProvider>
  );
}
