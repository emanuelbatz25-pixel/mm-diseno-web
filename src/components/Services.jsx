import { motion } from 'framer-motion';
import {
  MonitorSmartphone,
  Sparkles,
  Instagram,
  ArrowUpRight,
  Check,
  Palette,
  Layers,
} from 'lucide-react';
import { SERVICES_CONTENT, getWhatsAppLink } from '../data/siteContent';

const ICONS = {
  MonitorSmartphone,
  Sparkles,
  Instagram,
};

/**
 * Sección "Servicios" — Bento Grid interactivo con 3 tarjetas principales,
 * micro-animaciones al hover y detalle claro de cada servicio.
 */
export default function Services() {
  const [webService, identityService, socialService] = SERVICES_CONTENT.items;

  return (
    <section id="servicios" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Encabezado de sección */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-[#EEF2FC] px-4 py-1.5 text-xs font-semibold tracking-[0.14em] text-[#2B2ED4] uppercase">
              {SERVICES_CONTENT.eyebrow}
            </span>
            <h2 className="font-display mt-5 text-3xl leading-[1.06] font-extrabold tracking-[-0.03em] text-[#0F172A] sm:text-4xl lg:text-[2.85rem]">
              {SERVICES_CONTENT.titleStart}
              <span className="font-editorial font-normal text-[#2B2ED4] italic">
                {SERVICES_CONTENT.titleItalic}
              </span>
              .
            </h2>
          </div>

          <p className="max-w-md text-base leading-relaxed text-slate-600">
            {SERVICES_CONTENT.subtitle}
          </p>
        </motion.div>

        {/* Bento Grid interactivo */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Tarjeta 1 (Insignia oscura — 7 cols): Sitios Web a Medida & Catálogos */}
          <motion.article
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="group hero-mesh relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-white/10 p-8 text-[#F8FAFC] shadow-[0_24px_65px_-24px_rgba(6,6,13,0.65)] transition-transform duration-300 hover:-translate-y-1.5 sm:p-10 lg:col-span-7"
          >
            {/* Resplandor al hacer hover */}
            <div
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#2B2ED4]/35 blur-[90px] transition-opacity duration-500 group-hover:opacity-100 sm:opacity-70"
              aria-hidden="true"
            />

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-4">
                <div className="flex h-13 w-13 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.07] text-[#A5B4FC] transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#2B2ED4] group-hover:text-white">
                  <MonitorSmartphone className="h-6 w-6" aria-hidden="true" />
                </div>
                <span className="rounded-full border border-[#4F52F2]/40 bg-[#2B2ED4]/25 px-3.5 py-1 text-xs font-semibold text-[#C7D2FE]">
                  {webService.tag}
                </span>
              </div>

              <h3 className="font-display mt-7 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {webService.title}
              </h3>

              <p className="mt-3.5 max-w-xl text-base leading-relaxed text-slate-300">
                {webService.description}
              </p>

              <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {webService.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-2xl border border-white/[0.07] bg-white/[0.04] p-3.5 text-sm text-slate-200"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2B2ED4] text-white">
                      <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative z-10 mt-8 flex items-center justify-between border-t border-white/10 pt-6">
              <span className="font-display text-sm font-semibold tracking-widest text-slate-400">
                {webService.number} / WEB
              </span>
              <a
                href={getWhatsAppLink(webService.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#06060D] transition duration-300 hover:bg-[#EEF2FC] hover:shadow-[0_0_24px_rgba(255,255,255,0.35)]"
              >
                <span>{webService.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </a>
            </div>
          </motion.article>

          {/* Tarjeta 2 (Celeste Hielo — 5 cols): Identidad Visual */}
          <motion.article
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-[#2B2ED4]/10 bg-[#EEF2FC] p-8 text-[#0F172A] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#2B2ED4]/30 hover:shadow-[0_24px_55px_-24px_rgba(43,46,212,0.28)] sm:p-10 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-white text-[#2B2ED4] shadow-xs transition-all duration-300 group-hover:scale-105 group-hover:bg-[#2B2ED4] group-hover:text-white">
                  <Sparkles className="h-6 w-6" aria-hidden="true" />
                </div>
                <span className="rounded-full bg-white px-3.5 py-1 text-xs font-semibold text-[#2B2ED4]">
                  {identityService.tag}
                </span>
              </div>

              <h3 className="font-display mt-7 text-2xl font-bold tracking-tight text-[#0F172A]">
                {identityService.title}
              </h3>

              <p className="mt-3.5 text-base leading-relaxed text-slate-600">
                {identityService.description}
              </p>

              {/* Muestras visuales minimalistas de paleta/sistema */}
              <div className="mt-6 flex items-center gap-2 rounded-2xl border border-[#2B2ED4]/10 bg-white/80 p-3">
                <Palette className="h-4 w-4 text-[#2B2ED4]" aria-hidden="true" />
                <span className="text-xs font-medium text-slate-600">Sistema visual completo</span>
                <div className="ml-auto flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-4 w-4 rounded-full bg-[#06060D]" />
                  <span className="h-4 w-4 rounded-full bg-[#2B2ED4]" />
                  <span className="h-4 w-4 rounded-full bg-[#818CF8]" />
                  <span className="h-4 w-4 rounded-full border border-slate-200 bg-[#EEF2FC]" />
                </div>
              </div>

              <ul className="mt-6 space-y-3">
                {identityService.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2B2ED4]/12 text-[#2B2ED4]">
                      <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-[#2B2ED4]/10 pt-6">
              <span className="font-display text-sm font-semibold tracking-widest text-slate-400">
                {identityService.number} / BRANDING
              </span>
              <a
                href={getWhatsAppLink(identityService.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2B2ED4] transition hover:text-[#16187A]"
              >
                <span>{identityService.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </a>
            </div>
          </motion.article>

          {/* Tarjeta 3 (Bento horizontal completo — 12 cols): Gestión de Redes Sociales */}
          <motion.article
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="group relative grid grid-cols-1 items-center gap-8 overflow-hidden rounded-[2rem] border border-slate-200/80 bg-gradient-to-br from-white via-[#F7F9FE] to-[#EEF2FC] p-8 text-[#0F172A] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#2B2ED4]/30 hover:shadow-[0_24px_55px_-24px_rgba(43,46,212,0.22)] sm:p-10 lg:col-span-12 lg:grid-cols-12"
          >
            <div className="lg:col-span-7">
              <div className="flex items-center gap-4">
                <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-[#EEF2FC] text-[#2B2ED4] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#2B2ED4] group-hover:text-white">
                  <Instagram className="h-6 w-6" aria-hidden="true" />
                </div>
                <span className="rounded-full bg-[#EEF2FC] px-3.5 py-1 text-xs font-semibold text-[#2B2ED4]">
                  {socialService.tag}
                </span>
              </div>

              <h3 className="font-display mt-6 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                {socialService.title}
              </h3>

              <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
                {socialService.description}
              </p>

              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {socialService.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 rounded-2xl border border-[#2B2ED4]/10 bg-white/90 p-3.5 text-sm text-slate-700"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2B2ED4]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bloque visual derecho: Coherencia estética Feed + CTA */}
            <div className="flex flex-col justify-between gap-6 rounded-3xl border border-[#2B2ED4]/12 bg-white p-6 shadow-xs lg:col-span-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#06060D] text-xs font-bold text-white">
                    MM
                  </span>
                  <div>
                    <p className="text-xs font-bold text-[#0F172A]">Feed coherente</p>
                    <p className="text-[11px] text-slate-500">Web + Instagram en sintonía</p>
                  </div>
                </div>
                <Layers className="h-4 w-4 text-[#2B2ED4]" aria-hidden="true" />
              </div>

              {/* Mini grilla estética simulada de 3 piezas */}
              <div className="grid grid-cols-3 gap-2.5" aria-hidden="true">
                <div className="flex aspect-square flex-col justify-between rounded-xl bg-[#06060D] p-2.5 text-white">
                  <span className="text-[8px] tracking-widest text-[#93A4FF] uppercase">Post</span>
                  <span className="font-editorial text-sm leading-tight italic">Elevo tu marca</span>
                </div>
                <div className="flex aspect-square flex-col justify-between rounded-xl bg-[#EEF2FC] p-2.5 text-[#0F172A]">
                  <span className="text-[8px] font-semibold text-[#2B2ED4] uppercase">Tip</span>
                  <span className="font-display text-[11px] leading-tight font-bold">Diseño UX/UI</span>
                </div>
                <div className="flex aspect-square flex-col justify-between rounded-xl bg-gradient-to-br from-[#16187A] to-[#2B2ED4] p-2.5 text-white">
                  <span className="text-[8px] tracking-widest text-white/75 uppercase">Reel</span>
                  <span className="font-display text-[11px] leading-tight font-bold">Antes & Después</span>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="font-display text-xs font-semibold tracking-widest text-slate-400">
                  {socialService.number} / SOCIAL
                </span>
                <a
                  href={getWhatsAppLink(socialService.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-mm-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-white sm:text-sm"
                >
                  <span>{socialService.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
