import { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Footer from '../Footer/Footer';
import Nav from '../Nav/Nav';
import Background from '../Background/Background';
import CommandPalette from '../CommandPalette/CommandPalette';
import CursorFollower from '../UI/CursorFollower';
import ScrollProgress from '../UI/ScrollProgress';

// Runs when a new page's <main> mounts. After a client-side navigation it puts the
// reader at the top of the new page and moves focus to <main>, so keyboard and
// screen-reader users land on the new content instead of the link they left.
function RouteFocus({ firstLoad }) {
  useEffect(() => {
    if (firstLoad.current) {
      firstLoad.current = false;
      return;
    }
    window.scrollTo(0, 0);
    document.getElementById('main-content')?.focus({ preventScroll: true });
  }, [firstLoad]);
  return null;
}

export default function Layout() {
  const { pathname } = useLocation();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const firstLoad = useRef(true);

  return (
    <>
      <Background />
      <ScrollProgress />
      <CursorFollower />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-ink focus:text-paper focus:rounded-none focus:font-mono focus:text-sm"
      >
        Skip to main content
      </a>

      <Nav onOpenPalette={() => setPaletteOpen(true)} />
      <CommandPalette open={paletteOpen} setOpen={setPaletteOpen} />

      {/* initial={false}: the first page shows immediately instead of starting at
          opacity 0 in the prerendered HTML; later navigations still animate. */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          key={pathname}
          id="main-content"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
          tabIndex={-1}
          className="pt-20 focus:outline-none"
        >
          <RouteFocus firstLoad={firstLoad} />
          <Outlet />
        </motion.main>
      </AnimatePresence>

      <Footer />
    </>
  );
}
