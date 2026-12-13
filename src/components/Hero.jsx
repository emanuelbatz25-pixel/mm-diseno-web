import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Sparkles, Smartphone, CheckCircle2 } from 'lucide-react';
import { HERO_CONTENT, getWhatsAppLink } from '../data/siteContent';
import LogoMM from './LogoMM';

/**
 * Hero Section de alto impacto visual con fondo #06060D, aura cobalto animada,
 * tipografía gigante y showcase interactivo flotante (desktop + mobile) con parallax sutil.
 */
export default function Hero() {
  const showcaseRef = useRef(null);

  // Parallax suave reactivo al cursor sobre el showcase de dispositivos
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  const desktopX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const desktopY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);
  const mobileX = useTransform(smoothX, [-0.5, 0.5], [16, -16]);
  const mobileY = useTransform(smoothY, [-0.5, 0.5], [12, -12]);

  const handleMouseMove = (e) => {
    const rect = showcaseRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="inicio"
      className="hero-mesh relative min-h-[100svh] overflow-hidden pt-28 pb-20 text-[#F8FAFC] sm:pt-36 lg:flex lg:items-center lg:pt-32 lg:pb-24"
    >
      {/* Capa de grilla arquitectónica sutil */}
      <div className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-80" aria-hidden="true" />

      {/* Auras radiales animadas suavemente */}
      <div
        className="animate-aura pointer-events-none absolute -top-24 right-[-8%] h-[34rem] w-[34rem] rounded-full bg-[#2B2ED4]/30 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="animate-aura pointer-events-none absolute -bottom-32 left-[-10%] h-[28rem] w-[28rem] rounded-full bg-[#16187A]/40 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Columna izquierda: Copy principal y CTAs */}
        <div className="lg:col-span-6">
          {/* Badge superior */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.05] px-4 py-2 text-xs font-medium tracking-wide text-slate-200 backdrop-blur-md sm:text-sm"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#4F52F2] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#4F52F2]" />
            </span>
            <span>{HERO_CONTENT.badge}</span>
          </motion.div>

          {/* H1 gigante de alto impacto */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[2.6rem] leading-[0.96] font-extrabold tracking-[-0.04em] text-white sm:text-[3.5rem] lg:text-[3.15rem] xl:text-[3.7rem]"
          >
            <span className="block">{HERO_CONTENT.headlineTop}</span>
            <span className="mt-1 block bg-gradient-to-r from-white via-[#DCE2FF] to-[#7D82FF] bg-clip-text text-transparent sm:whitespace-nowrap">
              {HERO_CONTENT.headlineBottom}
            </span>
          </motion.h1>

          {/* Subtítulo con acentos en serif editorial cursiva */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-[#94A3B8] sm:text-xl"
          >
            {HERO_CONTENT.subtitleParts.before}
            <span className="font-editorial text-[1.32em] text-white italic">
              {HERO_CONTENT.subtitleParts.emphasis1}
            </span>
            {HERO_CONTENT.subtitleParts.middle}
            <span className="font-editorial text-[1.32em] text-[#C7D2FE] italic">
              {HERO_CONTENT.subtitleParts.emphasis2}
            </span>
            {HERO_CONTENT.subtitleParts.after}
          </motion.p>

          {/* Botones CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-mm-primary inline-flex items-center gap-2.5 rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white sm:text-base"
            >
              <span>{HERO_CONTENT.primaryCta}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#servicios"
              className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/[0.04] px-7 py-4 text-sm font-medium text-white backdrop-blur-md transition duration-300 hover:border-white/35 hover:bg-white/[0.1] sm:text-base"
            >
              <span>{HERO_CONTENT.secondaryCta}</span>
              <ChevronDown className="h-4 w-4 text-slate-300" aria-hidden="true" />
            </a>
          </motion.div>

          {/* Métricas / pilares minimalistas */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-11 grid max-w-md grid-cols-3 gap-4 border-t border-white/10 pt-7"
          >
            {HERO_CONTENT.metrics.map((metric) => (
              <div key={metric.label}>
                <p className="font-display text-xl font-bold text-white sm:text-2xl">
                  {metric.value}
                </p>
                <p className="mt-0.5 text-xs text-slate-400">{metric.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Columna derecha: Showcase interactivo flotante (Desktop + Mobile mockups) */}
        <motion.div
          ref={showcaseRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[36rem] lg:col-span-6 lg:max-w-none"
          aria-label="Vista previa interactiva de diseños web en computadora y celular"
        >
          {/* Resplandor detrás de los dispositivos */}
          <div
            className="pointer-events-none absolute inset-6 rounded-[2.5rem] bg-gradient-to-tr from-[#2B2ED4]/45 via-[#16187A]/30 to-transparent blur-3xl"
            aria-hidden="true"
          />

          <div className="relative pb-10 sm:pb-12">
            {/* Mockup Desktop */}
            <motion.div
              style={{ x: desktopX, y: desktopY }}
              className="animate-float relative rounded-[1.75rem] border border-white/14 bg-[#0D0E1B]/90 p-3 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:p-4"
            >
              {/* Barra superior del navegador */}
              <div className="mb-3 flex items-center justify-between px-2">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                </div>
                <div className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 text-[11px] tracking-wide text-slate-300">
                  atelier-studio.com
                </div>
                <div className="h-2 w-8 rounded-full bg-[#2B2ED4]/60" aria-hidden="true" />
              </div>

              {/* Contenido interior del sitio web de muestra */}
              <div className="overflow-hidden rounded-[1.25rem] border border-white/10 bg-gradient-to-br from-[#101228] via-[#0B0C1A] to-[#080912]">
                {/* Mini header interno */}
                <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-3.5">
                  <div className="flex items-center gap-2">
                    <LogoMM className="h-4 w-auto" />
                    <span className="text-[11px] font-semibold tracking-[0.18em] text-white/90 uppercase">
                      Studio
                    </span>
                  </div>
                  <div className="hidden items-center gap-4 text-[10px] text-slate-400 sm:flex">
                    <span>Colección</span>
                    <span>Sobre nosotros</span>
                    <span className="rounded-full bg-[#2B2ED4] px-2.5 py-1 font-medium text-white">
                      Catálogo
                    </span>
                  </div>
                </div>

                {/* Mini Hero + Grid editorial */}
                <div className="grid grid-cols-12 gap-4 p-5 sm:p-6">
                  <div className="col-span-7 flex flex-col justify-between">
                    <div>
                      <span className="inline-block rounded-full bg-[#2B2ED4]/25 px-2.5 py-0.5 text-[10px] font-medium text-[#A5B4FC]">
                        Nueva temporada · 2026
                      </span>
                      <p className="font-display mt-3 text-lg leading-tight font-bold text-white sm:text-xl">
                        Diseño que convierte{' '}
                        <span className="font-editorial font-normal text-[#C7D2FE] italic">
                          visitas
                        </span>{' '}
                        en clientes.
                      </p>
                      <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
                        Experiencias digitales limpias, rápidas y pensadas para potenciar tu identidad.
                      </p>
                    </div>

                    <div className="mt-5 flex items-center gap-2.5">
                      <span className="rounded-full bg-white px-3.5 py-1.5 text-[10px] font-semibold text-[#06060D]">
                        Explorar catálogo
                      </span>
                      <span className="text-[10px] text-slate-400">↗ Ver proyectos</span>
                    </div>
                  </div>

                  {/* Tarjetas visuales derechas dentro del mockup */}
                  <div className="col-span-5 space-y-2.5">
                    <div className="relative h-24 overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#2B2ED4]/60 via-[#16187A]/70 to-[#0B0B14] p-3 sm:h-28">
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] tracking-widest text-white/75 uppercase">
                          UI System
                        </span>
                        <Sparkles className="h-3.5 w-3.5 text-white/90" aria-hidden="true" />
                      </div>
                      <p className="font-editorial mt-5 text-lg leading-none text-white italic">
                        Estética Boutique
                      </p>
                      <div className="mt-2 h-1 w-14 rounded-full bg-white/40" />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="rounded-xl border border-white/10 bg-[#EEF2FC] p-2.5 text-[#0F172A]">
                        <p className="font-display text-sm font-extrabold">+180%</p>
                        <p className="text-[9px] text-slate-600">Consultas web</p>
                      </div>
                      <div className="rounded-xl border border-white/10 bg-white/[0.06] p-2.5 text-white">
                        <p className="font-display text-sm font-extrabold">0.8s</p>
                        <p className="text-[9px] text-slate-400">Carga rápida</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Mockup Mobile flotante superpuesto */}
            <motion.div
              style={{ x: mobileX, y: mobileY }}
              className="animate-float-delayed absolute -right-2 -bottom-3 z-20 w-[10.5rem] rounded-[1.85rem] border border-white/20 bg-[#0B0C16]/95 p-2 shadow-[0_28px_60px_-12px_rgba(6,6,13,0.95)] backdrop-blur-xl sm:-right-4 sm:-bottom-4 sm:w-[11.75rem]"
            >
              {/* Dynamic Island */}
              <div className="mx-auto mb-2 h-3 w-14 rounded-full bg-black/80" aria-hidden="true" />

              <div className="overflow-hidden rounded-[1.35rem] bg-[#EEF2FC] p-3 text-[#0F172A]">
                <div className="flex items-center justify-between">
                  <span className="font-display text-[10px] font-extrabold tracking-tight text-[#06060D]">
                    MM.WEBS
                  </span>
                  <span className="h-4 w-4 rounded-full bg-[#2B2ED4]/15" />
                </div>

                <div className="mt-2.5 rounded-xl bg-[#06060D] p-2.5 text-white">
                  <span className="text-[8px] tracking-widest text-[#93A4FF] uppercase">
                    Mobile First
                  </span>
                  <p className="font-display mt-1 text-xs leading-tight font-bold">
                    Tu catálogo en el celular
                  </p>
                  <span className="mt-2 inline-block rounded-full bg-[#2B2ED4] px-2.5 py-0.5 text-[8px] font-semibold">
                    Pedir por WhatsApp
                  </span>
                </div>

                <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                  <div className="rounded-lg bg-white p-2 shadow-xs">
                    <div className="h-7 rounded-md bg-gradient-to-br from-[#2B2ED4]/20 to-[#EEF2FC]" />
                    <div className="mt-1.5 h-1.5 w-10 rounded-full bg-slate-300" />
                  </div>
                  <div className="rounded-lg bg-white p-2 shadow-xs">
                    <div className="h-7 rounded-md bg-gradient-to-br from-[#06060D]/15 to-[#EEF2FC]" />
                    <div className="mt-1.5 h-1.5 w-8 rounded-full bg-slate-300" />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Chip flotante inferior izquierdo */}
            <div className="absolute bottom-2 left-2 z-20 hidden items-center gap-2.5 rounded-2xl border border-white/14 bg-[#0B0B14]/88 px-4 py-2.5 shadow-xl backdrop-blur-xl sm:flex">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#2B2ED4]/25 text-[#A5B4FC]">
                <Smartphone className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold text-white">100% Responsive</p>
                <p className="text-[11px] text-slate-400">Desktop & Mobile</p>
              </div>
            </div>

            {/* Chip flotante superior derecho */}
            <div className="absolute -top-4 right-4 z-20 hidden items-center gap-2 rounded-full border border-white/15 bg-[#0B0B14]/90 px-3.5 py-1.5 text-xs font-medium text-slate-100 shadow-lg backdrop-blur-xl sm:inline-flex">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#6366F1]" aria-hidden="true" />
              <span>Identidad + Conversión</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
