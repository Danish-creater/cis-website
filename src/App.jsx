import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, useLocation, Link } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import ErrorBoundary from './components/ErrorBoundary';
import SeoManager from './components/SeoManager';
import Home from './pages/Home';

// Inner pages are code-split so the home page loads fast
const About = lazy(() => import('./pages/About'));
const Path = lazy(() => import('./pages/Path'));
const Admission = lazy(() => import('./pages/Admission'));
const Results = lazy(() => import('./pages/Results'));
const Careers = lazy(() => import('./pages/Careers'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function NotFound() {
  return (
    <section className="section center">
      <h1>Page not found</h1>
      <Link to="/" className="btn btn-primary">Back to Home</Link>
    </section>
  );
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <SeoManager />
      <Header />
      <main>
        <ErrorBoundary>
          <Suspense fallback={<div className="loader" aria-label="Loading" />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/path" element={<Path />} />
              <Route path="/admission" element={<Admission />} />
              <Route path="/results" element={<Results />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>
      <Footer />
      <ChatWidget />
    </>
  );
}
