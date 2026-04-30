import { useEffect, useMemo, useState } from 'react';
import { GalleryLoader, Navbar } from './components/index.js';
import { ArkSpaceSection, AuthPage, Home, HubSection, JoinForm, ToolkitSection } from './pages/index.js';

const ROUTE_LABEL = {
  home: 'OVERVIEW',
  services: 'SERVICES',
  space: 'SPACE',
  cases: 'CASES',
  auth: 'SIGN IN',
  contact: 'JOIN OPC',
};

const ROUTE_ALIAS = {
  project: 'cases',
  projects: 'cases',
  toolkit: 'services',
  arkspace: 'space',
  'arkspace-space': 'space',
  'arkspace-generator': 'space',
  'arkspace-learning': 'space',
  join: 'contact',
};

const normalizeRoute = route => {
  const key = (route || '').toLowerCase();
  const mapped = ROUTE_ALIAS[key] || key;
  return ROUTE_LABEL[mapped] ? mapped : 'home';
};

const readRouteFromUrl = () => {
  const params = new URLSearchParams(window.location.search);
  const fromQuery = params.get('route') || params.get('page') || '';
  const fromHash = window.location.hash.replace(/^#\/?/, '');
  return normalizeRoute(fromQuery || fromHash || 'home');
};

export default function App() {
  const [currentRoute, setCurrentRoute] = useState(readRouteFromUrl);
  const [transitioning, setTransitioning] = useState(false);
  const [galleryLoaderSeen, setGalleryLoaderSeen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY || 0);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setCurrentRoute(readRouteFromUrl());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('.opc-reveal'));
    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) entry.target.classList.add('is-visible');
        });
      },
      { threshold: 0.18, rootMargin: '0px 0px -10% 0px' }
    );

    elements.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [currentRoute]);

  const navigate = route => {
    const next = normalizeRoute(route);
    if (next === currentRoute) return;

    setTransitioning(true);
    window.setTimeout(() => {
      setCurrentRoute(next);
      const url = new URL(window.location.href);
      url.searchParams.set('route', next);
      window.history.pushState({ route: next }, '', `${url.pathname}${url.search}${url.hash}`);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }, 160);
    window.setTimeout(() => setTransitioning(false), 520);
  };

  const routeNode = useMemo(() => {
    if (currentRoute === 'services') return <ToolkitSection onNavigate={navigate} />;
    if (currentRoute === 'space') return <ArkSpaceSection onNavigate={navigate} />;
    if (currentRoute === 'cases') return <HubSection onNavigate={navigate} />;
    if (currentRoute === 'auth') return <AuthPage onNavigate={navigate} />;
    if (currentRoute === 'contact') return <JoinForm onNavigate={navigate} />;
    return <Home scrollY={scrollY} onNavigate={navigate} entered={galleryLoaderSeen} />;
  }, [currentRoute, scrollY, galleryLoaderSeen]);

  const showGalleryLoader = currentRoute === 'home' && !galleryLoaderSeen;

  return (
    <div className="opc-app-shell">
      <Navbar currentRoute={currentRoute} setCurrentRoute={navigate} />
      {showGalleryLoader && <GalleryLoader onComplete={() => setGalleryLoaderSeen(true)} />}

      <div className={`opc-route-wipe ${transitioning ? 'is-active' : ''}`} aria-hidden={!transitioning}>
        <span>{ROUTE_LABEL[currentRoute] || 'OPC'}</span>
      </div>

      <main className="opc-main-shell">{routeNode}</main>
    </div>
  );
}
