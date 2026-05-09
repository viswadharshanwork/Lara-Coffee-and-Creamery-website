import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Highlights from './components/Highlights';
import Hours from './components/Hours';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import SmoothScroll from './components/SmoothScroll';
import ScrollProgress from './components/ScrollProgress';

export default function App() {
  // Respect prefers-reduced-motion
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      document.documentElement.classList.add('reduce-motion');
    }
  }, []);

  return (
    <SmoothScroll>
      <div className="relative min-h-screen">
        <ScrollProgress />
        <Navbar />
        <main>
          <Hero />
          <About />
          <Menu />
          <Highlights />
          <Hours />
          <Reviews />
        </main>
        <Footer />
      </div>
    </SmoothScroll>
  );
}

