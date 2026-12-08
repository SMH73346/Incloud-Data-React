import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header.jsx';
import BackToTop from './BackToTop.jsx';

export default function Layout() {
  const { pathname, hash } = useLocation();

  // WordPress-style navigation: every page opens at the top.
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div className="wrapper">
      <div className="wrapper-top-space" />
      <Header />
      {/* key re-mounts the page so the "animsition" fade-in plays on every navigation */}
      <main className="page-wrapper page-fade-in" key={pathname}>
        <Outlet />
      </main>
      <BackToTop />
    </div>
  );
}
