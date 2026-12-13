import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import LogoMM from './LogoMM';
import { NAV_LINKS, SITE_CONFIG, getWhatsAppLink } from '../data/siteContent';

/**
 * Navbar Sticky con efecto Glassmorphism, indicador de sección activa
 * y navegación móvil accesible en un único landmark <nav>.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#inicio');

  // Detecta el desplazamiento para intensificar el efecto glassmorphism
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Observa secciones visibles para marcar el enlace activo con aria-current
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.replace('#', ''));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.4] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Cierra el menú móvil con tecla Escape
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-3 bg-[#06060D]/80 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_8px_32px_rgba(6,6,13,0.45)]'
          : 'py-5 bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Izquierda: Logo SVG MM */}
        <a
          href="#inicio"
          aria-label={`${SITE_CONFIG.brandName} — Volver al inicio`}
          className="group flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-[#4F52F2]"
        >
          <LogoMM className="h-8 w-auto transition-transform duration-300 group-hover:scale-105" />
          <span className="hidden text-xs font-medium tracking-[0.2em] text-slate-300/90 uppercase sm:inline-block">
            Diseño Web
          </span>
        </a>

        {/* Centro + Móvil: Un solo landmark <nav> semántico */}
        <nav aria-label="Navegación principal" className="flex items-center">
          {/* Enlaces desktop */}
          <ul className="hidden items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] px-2 py-1.5 backdrop-blur-md lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative inline-flex items-center rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? 'bg-white/[0.11] text-white'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Botón menú móvil */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white transition hover:bg-white/10 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        {/* Derecha: Botón destacado Coordinar Diseño -> directo a WhatsApp (Desktop) */}
        <div className="hidden lg:block">
          <a
            href={getWhatsAppLink('Hola Maika, me interesa coordinar un diseño para mi marca.')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-mm-primary inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white"
          >
            <span>Coordinar Diseño</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Panel desplegable móvil con glassmorphism */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mx-4 mt-3 overflow-hidden rounded-3xl border border-white/12 bg-[#0B0B14]/95 p-5 shadow-2xl backdrop-blur-2xl lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={isActive ? 'location' : undefined}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium transition ${
                        isActive
                          ? 'bg-[#2B2ED4]/25 text-white'
                          : 'text-slate-300 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <span>{link.label}</span>
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isActive ? 'bg-[#4F52F2]' : 'bg-transparent'
                        }`}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 border-t border-white/10 pt-4">
              <a
                href={getWhatsAppLink('Hola Maika, me interesa coordinar un diseño para mi marca.')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="btn-mm-primary flex w-full items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white"
              >
                <span>Coordinar Diseño</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
