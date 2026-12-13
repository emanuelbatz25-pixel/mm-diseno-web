import { motion } from 'framer-motion';
import { PROCESS_CONTENT } from '../data/siteContent';

/**
 * Sección "Mi Proceso" — Contraste oscuro #06060D con aura cobalto sutil,
 * línea de tiempo horizontal en desktop y vertical en mobile (01 a 04).
 */
export default function Process() {
  return (
    <section
      id="proceso"
      className="hero-mesh relative overflow-hidden py-24 text-[#F8FAFC] sm:py-32"
    >
      <div className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Encabezado */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-semibold tracking-[0.14em] text-[#A5B4FC] uppercase">
            {PROCESS_CONTENT.eyebrow}
          </span>
          <h2 className="font-display mt-5 text-3xl leading-[1.08] font-extrabold tracking-[-0.03em] text-white sm:text-4xl lg:text-[2.85rem]">
            {PROCESS_CONTENT.titleStart}
            <span className="font-editorial font-normal text-[#C7D2FE] italic">
              {PROCESS_CONTENT.titleItalic}
            </span>
            .
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#94A3B8] sm:text-lg">
            {PROCESS_CONTENT.subtitle}
          </p>
        </motion.div>

        {/* Timeline horizontal (desktop) / vertical (mobile) */}
        <div className="relative mt-16">
          {/* Línea conectora horizontal en desktop */}
          <div
            className="pointer-events-none absolute top-[2.1rem] right-12 left-12 hidden h-px bg-gradient-to-r from-[#2B2ED4]/20 via-[#4F52F2]/75 to-[#2B2ED4]/20 lg:block"
            aria-hidden="true"
          />

          {/* Línea conectora vertical en mobile */}
          <div
            className="pointer-events-none absolute top-6 bottom-6 left-[1.65rem] w-px bg-gradient-to-b from-[#4F52F2]/80 via-[#2B2ED4]/45 to-transparent lg:hidden"
            aria-hidden="true"
          />

          <ol className="grid grid-cols-1 gap-6 lg:grid-cols-4 lg:gap-5">
            {PROCESS_CONTENT.steps.map((step, index) => (
              <motion.li
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative pl-14 lg:pl-0"
              >
                {/* Nodo numerado (estilo destacadas de Instagram, elevado) */}
                <div className="absolute top-2 left-0 flex h-13 w-13 items-center justify-center rounded-full border border-[#4F52F2]/55 bg-[#0B0B14] shadow-[0_0_24px_rgba(43,46,212,0.55)] lg:relative lg:top-0 lg:mb-7 lg:h-16 lg:w-16">
                  <span className="font-display text-base font-extrabold text-white lg:text-lg">
                    {step.number}
                  </span>
                </div>

                {/* Tarjeta del paso */}
                <div className="group h-full rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md transition-all duration-300 hover:border-[#4F52F2]/50 hover:bg-white/[0.07] sm:p-7">
                  <span className="text-[11px] font-semibold tracking-[0.18em] text-[#818CF8] uppercase">
                    Paso {step.number}
                  </span>
                  <h3 className="font-display mt-2.5 text-xl font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-[0.95rem]">
                    {step.description}
                  </p>
                  <p className="mt-4 border-t border-white/[0.08] pt-4 text-xs leading-relaxed text-slate-400">
                    {step.detail}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
