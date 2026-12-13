import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_CONTENT, getWhatsAppLink } from '../data/siteContent';

/**
 * Sección "Mi Trabajo / Portafolio"
 * Galería moderna de proyectos con filtros por categoría, preview limpia y zoom suave.
 * Para reemplazar imágenes o proyectos reales, editá PORTFOLIO_CONTENT en src/data/siteContent.js
 */
export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('Todos');

  const filteredProjects =
    activeCategory === 'Todos'
      ? PORTFOLIO_CONTENT.projects
      : PORTFOLIO_CONTENT.projects.filter(
          (project) => project.filterGroup === activeCategory
        );

  return (
    <section id="trabajo" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Encabezado + Filtros de categoría */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center rounded-full bg-[#EEF2FC] px-4 py-1.5 text-xs font-semibold tracking-[0.14em] text-[#2B2ED4] uppercase">
              {PORTFOLIO_CONTENT.eyebrow}
            </span>
            <h2 className="font-display mt-5 text-3xl leading-[1.06] font-extrabold tracking-[-0.03em] text-[#0F172A] sm:text-4xl lg:text-[2.85rem]">
              {PORTFOLIO_CONTENT.titleStart}
              <span className="font-editorial font-normal text-[#2B2ED4] italic">
                {PORTFOLIO_CONTENT.titleItalic}
              </span>
              .
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {PORTFOLIO_CONTENT.subtitle}
            </p>
          </motion.div>

          {/* Pastillas de filtro */}
          <div
            role="group"
            aria-label="Filtrar proyectos por rubro"
            className="flex flex-wrap gap-2"
          >
            {PORTFOLIO_CONTENT.categories.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={isSelected}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                    isSelected
                      ? 'bg-[#06060D] text-white shadow-sm'
                      : 'bg-[#EEF2FC] text-slate-700 hover:bg-[#E2E9FA] hover:text-[#0F172A]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grilla de proyectos */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex flex-col overflow-hidden rounded-[2rem] border border-slate-200/80 bg-[#EEF2FC]/55 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#2B2ED4]/30 hover:bg-[#EEF2FC] hover:shadow-[0_24px_60px_-24px_rgba(22,24,122,0.25)]"
              >
                {/* Preview visual con efecto zoom suave */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#0B0B14]">
                  <img
                    src={project.image}
                    alt={`Vista previa del proyecto ${project.title} — ${project.category}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Etiqueta flotante de categoría */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="rounded-full border border-white/25 bg-[#06060D]/75 px-3.5 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur-md">
                      {project.category}
                    </span>
                  </div>

                  {/* Año */}
                  <span className="absolute top-4 right-4 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-[#0F172A] backdrop-blur-sm">
                    {project.year}
                  </span>
                </div>

                {/* Detalle del proyecto */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <h3 className="font-display text-xl font-bold tracking-tight text-[#0F172A]">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-6">
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-white px-3 py-1 text-[11px] font-medium text-slate-600 ring-1 ring-slate-200/80"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Acción directa a WhatsApp inspirada en el proyecto */}
                    <div className="mt-5 border-t border-[#2B2ED4]/10 pt-4">
                      <a
                        href={getWhatsAppLink(
                          `¡Hola Maika! Me encantó el proyecto "${project.title}" (${project.category}) y quiero algo similar para mi marca.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2B2ED4] transition hover:text-[#16187A]"
                      >
                        <span>Quiero un estilo similar</span>
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
