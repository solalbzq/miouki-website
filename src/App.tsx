import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Work } from './components/Work';
import { Method } from './components/Method';
import { Faq } from './components/Faq';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <>
      <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-content focus:px-4 focus:py-2 focus:text-surface">
        Aller au contenu
      </a>
      <Nav />
      <main id="contenu">
        <Hero />
        <Work />
        <Services />
        <Method />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
