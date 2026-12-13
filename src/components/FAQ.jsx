import { motion } from 'framer-motion';
import { Plus, MessageCircle } from 'lucide-react';
import { FAQ_CONTENT, getWhatsAppLink } from '../data/siteContent';

/**
 * Sección "Consultas Frecuentes" — Acordeón semántico nativo (<details> + <summary>)
 * con animación suave a altura intrínseca (::details-content + interpolate-size)
 * y buscabilidad nativa (Ctrl+F) siguiendo estándares modernos de la web.
 */
export default function FAQ() {
  return (
    <section
      id="consultas"
      aria-labelledby="faq-heading"
      className="bg-[#EEF2FC] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Columna izquierda: Título y acceso rápido a consulta directa */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <span className="inline-flex items-center rounded-full bg-white px-4 py-1.5 text-xs font-semibold tracking-[0.14em] text-[#2B2ED4] uppercase shadow-2xs">
              {FAQ_CONTENT.eyebrow}
            </span>

            <h2
              id="faq-heading"
              className="font-display mt-5 text-3xl leading-[1.08] font-extrabold tracking-[-0.03em] text-[#0F172A] sm:text-4xl lg:text-[2.65rem]"
            >
              {FAQ_CONTENT.titleStart}
              <span className="font-editorial font-normal text-[#2B2ED4] italic">
                {FAQ_CONTENT.titleItalic}
              </span>
              .
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {FAQ_CONTENT.subtitle}
            </p>

            {/* Tarjeta de ayuda rápida */}
            <div className="mt-8 rounded-3xl border border-[#2B2ED4]/12 bg-white p-6 shadow-xs">
              <p className="text-sm font-semibold text-[#0F172A]">
                ¿Tenés otra duda puntual sobre tu proyecto?
              </p>
              <p className="mt-1.5 text-sm text-slate-600">
                Escribime directo y lo vemos juntas sin compromiso.
              </p>
              <a
                href={getWhatsAppLink(
                  '¡Hola Maika! Tengo una consulta antes de empezar mi proyecto web.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#2B2ED4] transition hover:text-[#16187A]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Hacer una consulta rápida</span>
              </a>
            </div>
          </motion.div>

          {/* Columna derecha: Lista de <details> nativos no exclusivos */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4 lg:col-span-7"
          >
            {FAQ_CONTENT.items.map((item, idx) => (
              <details
                key={item.id}
                open={idx === 0}
                className="mm-faq-item group rounded-[1.5rem] border border-[#2B2ED4]/10 bg-white shadow-[0_10px_30px_-20px_rgba(15,23,42,0.18)] transition-colors duration-200 hover:border-[#2B2ED4]/30 open:border-[#2B2ED4]/35"
              >
                <summary className="flex items-center gap-4 px-6 py-5 text-left text-base font-semibold text-[#0F172A] select-none sm:px-7 sm:py-6 sm:text-lg">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EEF2FC] text-[#2B2ED4] transition-colors group-open:bg-[#2B2ED4] group-open:text-white">
                    <Plus className="mm-faq-icon h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                  </span>
                  <span className="flex-1 leading-snug">{item.question}</span>
                </summary>

                <div className="px-6 pt-0 pb-6 pl-[4.75rem] text-sm leading-relaxed text-slate-600 sm:px-7 sm:pb-7 sm:pl-[5.25rem] sm:text-base">
                  <p>{item.answer}</p>
                </div>
              </details>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
