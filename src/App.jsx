import React, { useCallback, useState } from 'react';
import { StoreProvider } from './context/StoreContext.jsx';
import useCatalog from './hooks/useCatalog.js';
import useDebounce from './hooks/useDebounce.js';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Marquee from './components/Marquee.jsx';
import Spotlight from './components/Spotlight.jsx';
import Catalog from './components/Catalog.jsx';
import Universe from './components/Universe.jsx';
import Newsletter from './components/Newsletter.jsx';
import Footer from './components/Footer.jsx';
import DetailModal from './components/DetailModal.jsx';
import Drawer from './components/Drawer.jsx';
import Toasts from './components/Toasts.jsx';
import BackToTop from './components/BackToTop.jsx';
import './styles/main.css';

function Page() {
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search.trim(), 450);
  const [selected, setSelected] = useState(null);
  const [drawer, setDrawer] = useState({ open: false, tab: 'cart' });
  const featured = useCatalog('comic', '');

  const openItem = useCallback((item) => setSelected(item), []);
  const closeItem = useCallback(() => setSelected(null), []);
  const closeDrawer = useCallback(() => setDrawer((d) => ({ ...d, open: false })), []);

  const onTeam = (query) => {
    setSearch(query);
    document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Navbar search={search} onSearch={setSearch} onOpenDrawer={(tab) => setDrawer({ open: true, tab })} />
      <main>
        <Hero />
        <Marquee />
        <Spotlight
          items={featured.items.filter((c) => c.description).concat(featured.items.filter((c) => !c.description))}
          onOpen={openItem}
        />
        <Catalog search={debouncedSearch} onClearSearch={() => setSearch('')} onOpen={openItem} />
        <Marquee reverse />
        <Universe onOpen={openItem} onTeam={onTeam} />
        <Newsletter />
      </main>
      <Footer />

      <DetailModal item={selected} onClose={closeItem} />
      <Drawer
        open={drawer.open}
        tab={drawer.tab}
        onTab={(tab) => setDrawer({ open: true, tab })}
        onClose={closeDrawer}
        onOpenItem={(item) => {
          closeDrawer();
          openItem(item);
        }}
      />
      <Toasts />
      <BackToTop />
    </>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <Page />
    </StoreProvider>
  );
}
