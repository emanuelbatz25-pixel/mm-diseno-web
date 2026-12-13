import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Process from './components/Process';
import Portfolio from './components/Portfolio';
import FAQ from './components/FAQ';
import ContactFooter from './components/ContactFooter';
import WhatsAppFloat from './components/WhatsAppFloat';

/**
 * Aplicación principal — MM | Diseño Web (@mm.webs)
 * Respeta automáticamente la preferencia del sistema prefers-reduced-motion.
 */
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      {/* Enlace accesible para saltar directamente al contenido principal */}
      <a
        href="#contenido-principal"
        className="visually-hidden focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[#2B2ED4] focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Ir al contenido principal
      </a>

      <Navbar />

      <main id="contenido-principal">
        <Hero />
        <About />
        <Services />
        <Process />
        <Portfolio />
        <FAQ />
        <ContactFooter />
      </main>

      <WhatsAppFloat />
    </MotionConfig>
  );
}
