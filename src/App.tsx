import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { About } from './components/sections/About';
import { Activities } from './components/sections/Activities';
import { Announcements } from './components/sections/Announcements';
import { Gallery } from './components/sections/Gallery';
import { Hero } from './components/sections/Hero';
import { Speakers } from './components/sections/Speakers';
import { Suggestions } from './components/sections/Suggestions';
import { Videos } from './components/sections/Videos';
import { useRevealOnScroll } from './hooks/useRevealOnScroll';

export default function App() {
  useRevealOnScroll();

  return (
    <>
      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>
      <Navbar />
      <main id="contenido">
        <Hero />
        <Gallery />
        <Videos />
        <Speakers />
        <About />
        <Activities />
        <Suggestions />
        <Announcements />
      </main>
      <Footer />
    </>
  );
}
