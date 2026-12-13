import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import { ABOUT_CONTENT, SITE_CONFIG } from '../data/siteContent';
import LogoMM from './LogoMM';

/**
 * Sección "Sobre Mí" — Layout asimétrico sobre fondo blanco limpio,
 * foto de Maika con recorte orgánico y borde degradado, tarjeta #EEF2FC y badges de diferencial.
 */
export default function About() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="sobre-mi" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Columna izquierda: Foto con recorte orgánico moderno y borde degradado */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none"
          >
            <div className="relative mx-auto max-w-[23rem]">
              {/* Halo decorativo suave en celeste hielo y cobalto */}
              <div
                className="pointer-events-none absolute -inset-4 rounded-[3.2rem] bg-gradient-to-tr from-[#2B2ED4]/18 via-[#EEF2FC] to-[#4F52F2]/12 blur-2xl"
                aria-hidden="true"
              />

              {/* Contenedor con borde degradado sutil y recorte orgánico */}
              <div className="relative rounded-[2.6rem] rounded-tr-[5.5rem] bg-gradient-to-br from-[#2B2ED4] via-[#6366F1]/55 to-[#EEF2FC] p-[3px] shadow-[0_24px_60px_-20px_rgba(22,24,122,0.28)]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2.45rem] rounded-tr-[5.3rem] bg-[#0B0B14]">
                  {!imgError ? (
                    <img
                      src={SITE_CONFIG.founderImage}
                      alt={`Retrato de ${SITE_CONFIG.founderName}, fundadora de ${SITE_CONFIG.brandName}`}
                      loading="lazy"
                      onError={() => setImgError(true)}
                      className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                    />
                  ) : (
                    /* Fallback elegante si todavía no se cargó /assets/maika.jpg */
                    <div className="hero-mesh flex h-full w-full flex-col items-center justify-center p-8 text-center text-white">
                      <LogoMM className="h-14 w-auto opacity-95" />
                      <p className="font-display mt-5 text-lg font-bold">
                        {SITE_CONFIG.founderName}
                      </p>
                      <p className="mt-1.5 text-xs text-slate-300">
                        Colocá tu foto en{' '}
                        <code className="rounded bg-white/10 px-1.5 py-0.5 text-[#C7D2FE]">
                          /public/assets/maika.jpg
                        </code>
                      </p>
                    </div>
                  )}

                  {/* Pie sutil sobre el retrato */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#06060D]/80 via-[#06060D]/25 to-transparent p-6 pt-16">
                    <p className="text-xs font-medium tracking-wide text-white/95">
                      {ABOUT_CONTENT.imageCaption}
                    </p>
                  </div>
                </div>
              </div>

              {/* Sello flotante boutique (arriba a la izquierda para no tapar el pie de foto) */}
              <div className="absolute -top-4 -left-3 z-10 flex items-center gap-2.5 rounded-2xl border border-[#2B2ED4]/15 bg-white px-4 py-3 shadow-[0_16px_40px_-12px_rgba(15,23,42,0.18)] sm:-left-5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#06060D] text-white">
                  <Sparkles className="h-4 w-4 text-[#818CF8]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#0F172A]">{SITE_CONFIG.instagramHandle}</p>
                  <p className="text-[11px] text-slate-500">Diseño Web & Branding</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Columna derecha: Encabezado + tarjeta Celeste Hielo #EEF2FC + badges */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-[#EEF2FC] px-4 py-1.5 text-xs font-semibold tracking-[0.14em] text-[#2B2ED4] uppercase">
              {ABOUT_CONTENT.eyebrow}
            </span>

            <h2 className="font-display mt-5 text-3xl leading-[1.08] font-extrabold tracking-[-0.03em] text-[#0F172A] sm:text-4xl lg:text-[2.75rem]">
              {ABOUT_CONTENT.titleStart}
              <span className="font-editorial font-normal text-[#2B2ED4] italic">
                {ABOUT_CONTENT.titleItalic}
              </span>
              .
            </h2>

            {/* Tarjeta Celeste Hielo #EEF2FC con bordes muy redondeados */}
            <div className="mt-8 rounded-[2rem] border border-[#2B2ED4]/[0.08] bg-[#EEF2FC] p-7 shadow-[0_12px_40px_-24px_rgba(43,46,212,0.22)] sm:p-9">
              <div className="space-y-5 text-base leading-relaxed text-[#0F172A]/85 sm:text-[1.075rem]">
                {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                  <p key={index} className={index === 0 ? 'font-medium text-[#0F172A]' : ''}>
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Mini-badges de diferencial */}
              <div className="mt-8 flex flex-wrap gap-3 border-t border-[#2B2ED4]/12 pt-6">
                {ABOUT_CONTENT.badges.map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center gap-2 rounded-full border border-[#2B2ED4]/14 bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] shadow-2xs sm:text-sm"
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#2B2ED4] text-white">
                      <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                    </span>
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
