import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  Instagram,
  Mail,
  Send,
} from 'lucide-react';
import {
  CONTACT_CONTENT,
  NAV_LINKS,
  SITE_CONFIG,
  getWhatsAppLink,
} from '../data/siteContent';
import LogoMM from './LogoMM';
import WhatsAppIcon from './WhatsAppIcon';

/**
 * CTA Final + Formulario Minimalista con validación accesible post-interacción (:user-invalid)
 * + Footer negro profundo #06060D con monograma MM y canales de contacto.
 */
export default function ContactFooter() {
  const formRef = useRef(null);
  const [formData, setFormData] = useState({
    nombre: '',
    marca: '',
    servicio: '',
    mensaje: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [ariaAnnouncement, setAriaAnnouncement] = useState('');
  const [invalidFields, setInvalidFields] = useState({});

  const syncFieldValidity = (el, announce = false) => {
    if (!el || !el.name) return;
    const isInvalid = !el.validity.valid;
    setInvalidFields((prev) => ({ ...prev, [el.name]: isInvalid }));
    if (announce && isInvalid) {
      setAriaAnnouncement(`Revisá el campo ${el.dataset.label || el.name}.`);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (invalidFields[name]) {
      syncFieldValidity(e.target, false);
    }
  };

  const handleBlur = (e) => {
    if (e.target.value !== '' || e.target.required) {
      syncFieldValidity(e.target, true);
    }
  };

  const buildCustomWhatsAppMessage = () => {
    return [
      `¡Hola Maika! Soy ${formData.nombre}.`,
      `Mi marca / rubro es: ${formData.marca}.`,
      `Estoy buscando: ${formData.servicio}.`,
      `Te cuento un poco más: ${formData.mensaje}`,
    ].join('\n');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;

    // Verifica validez nativa y enfoca el primer campo inválido si corresponde
    if (!form.checkValidity()) {
      const controls = Array.from(form.elements).filter((el) =>
        el.matches?.('input, select, textarea')
      );
      const nextInvalid = {};
      let firstInvalid = null;
      for (const control of controls) {
        const isBad = !control.validity.valid;
        nextInvalid[control.name] = isBad;
        if (isBad && !firstInvalid) firstInvalid = control;
      }
      setInvalidFields(nextInvalid);
      if (firstInvalid) {
        firstInvalid.focus();
        setAriaAnnouncement(
          `Por favor completá el campo obligatorio: ${firstInvalid.dataset.label || firstInvalid.name}.`
        );
      }
      return;
    }

    setInvalidFields({});
    setSubmitted(true);
    setAriaAnnouncement('Abriendo WhatsApp con tu consulta lista para enviar.');

    // Abre WhatsApp de Maika directamente con la consulta armada
    const waUrl = getWhatsAppLink(buildCustomWhatsAppMessage());
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const resetForm = () => {
    setFormData({ nombre: '', marca: '', servicio: '', mensaje: '' });
    setInvalidFields({});
    setSubmitted(false);
    setAriaAnnouncement('');
  };

  return (
    <div className="bg-[#06060D] text-[#F8FAFC]">
      {/* Sección CTA Final + Formulario */}
      <section id="contacto" className="relative pt-20 pb-20 sm:pt-28 sm:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="cta-mesh relative overflow-hidden rounded-[2.25rem] border border-white/12 p-7 shadow-[0_32px_90px_-28px_rgba(43,46,212,0.55)] sm:p-12 lg:p-16"
          >
            <div
              className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-60"
              aria-hidden="true"
            />

            <div className="relative z-10 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
              {/* Columna izquierda: Banner de conversión + contacto directo */}
              <div className="lg:col-span-6">
                <span className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.07] px-4 py-1.5 text-xs font-semibold tracking-[0.14em] text-[#C7D2FE] uppercase">
                  {CONTACT_CONTENT.eyebrow}
                </span>

                <h2 className="font-display mt-6 text-3xl leading-[1.04] font-extrabold tracking-[-0.03em] text-white sm:text-4xl lg:text-[3rem]">
                  {CONTACT_CONTENT.titleStart}
                  <span className="font-editorial font-normal text-[#C7D2FE] italic">
                    {CONTACT_CONTENT.titleItalic}
                  </span>
                </h2>

                <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">
                  {CONTACT_CONTENT.subtitle}
                </p>

                {/* Botón principal directo a WhatsApp */}
                <div className="mt-8">
                  <a
                    href={getWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-[#06060D] shadow-[0_14px_38px_-10px_rgba(255,255,255,0.4)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#EEF2FC] sm:text-base"
                  >
                    <WhatsAppIcon className="h-5 w-5 text-[#2B2ED4]" />
                    <span>{CONTACT_CONTENT.whatsappButton}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>

                {/* Tarjetas de canales directos */}
                <div className="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <a
                    href={getWhatsAppLink('Hola Maika, me interesa empezar un proyecto.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] p-3.5 backdrop-blur-md transition hover:border-white/25 hover:bg-white/[0.09]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white transition group-hover:bg-[#2B2ED4]">
                      <WhatsAppIcon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium tracking-wider text-slate-400 uppercase">
                        WhatsApp
                      </p>
                      <p className="text-[13px] font-semibold whitespace-nowrap text-white">
                        {SITE_CONFIG.whatsappDisplay}
                      </p>
                    </div>
                  </a>

                  <a
                    href={SITE_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] p-3.5 backdrop-blur-md transition hover:border-white/25 hover:bg-white/[0.09]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white transition group-hover:bg-[#2B2ED4]">
                      <Instagram className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium tracking-wider text-slate-400 uppercase">
                        Instagram
                      </p>
                      <p className="text-[13px] font-semibold text-white">
                        {SITE_CONFIG.instagramHandle}
                      </p>
                    </div>
                  </a>

                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] p-3.5 backdrop-blur-md transition hover:border-white/25 hover:bg-white/[0.09] sm:col-span-2"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white transition group-hover:bg-[#2B2ED4]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium tracking-wider text-slate-400 uppercase">
                        Correo
                      </p>
                      <p className="text-[13px] font-semibold break-all text-white">
                        {SITE_CONFIG.email}
                      </p>
                    </div>
                  </a>
                </div>
              </div>

              {/* Columna derecha: Formulario minimalista de contacto */}
              <div className="rounded-[1.75rem] border border-white/12 bg-[#06060D]/72 p-6 backdrop-blur-xl sm:p-8 lg:col-span-6">
                {/* Región accesible para lectores de pantalla */}
                <div aria-live="polite" className="visually-hidden">
                  {ariaAnnouncement}
                </div>

                {submitted ? (
                  <div className="flex flex-col items-center py-8 text-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#2B2ED4]/25 text-[#A5B4FC]">
                      <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                    </div>
                    <h3 className="font-display mt-5 text-2xl font-bold text-white">
                      ¡Gracias, {formData.nombre}!
                    </h3>
                    <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-slate-300">
                      Tu consulta ya está lista. Tocá el botón de abajo para enviármela directo por WhatsApp y coordinar tu diseño.
                    </p>
                    <div className="mt-7 flex flex-wrap justify-center gap-3">
                      <a
                        href={getWhatsAppLink(buildCustomWhatsAppMessage())}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-mm-primary inline-flex items-center gap-2.5 rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-white"
                      >
                        <WhatsAppIcon className="h-4 w-4" />
                        <span>Enviar consulta por WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={resetForm}
                        className="rounded-full border border-white/15 px-5 py-3.5 text-sm font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
                      >
                        Nueva consulta
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    ref={formRef}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    <div>
                      <h3 className="font-display text-xl font-bold text-white">
                        Contame sobre tu marca
                      </h3>
                      <p className="mt-1 text-xs text-slate-400">
                        Completá estos datos breves y coordinamos una propuesta a medida.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {/* Nombre */}
                      <div>
                        <label
                          htmlFor="contacto-nombre"
                          className="mb-1.5 block text-xs font-medium text-slate-200"
                        >
                          Nombre *
                        </label>
                        <input
                          id="contacto-nombre"
                          name="nombre"
                          type="text"
                          required
                          minLength={2}
                          autoComplete="name"
                          placeholder="Tu nombre"
                          data-label="Nombre"
                          value={formData.nombre}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          aria-invalid={invalidFields.nombre ? 'true' : 'false'}
                          aria-describedby={
                            invalidFields.nombre ? 'error-nombre' : undefined
                          }
                          className={`mm-input w-full rounded-xl border border-white/14 bg-white/[0.05] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition focus:border-[#4F52F2] focus:bg-white/[0.08] focus:outline-none ${
                            invalidFields.nombre ? 'is-invalid' : ''
                          }`}
                        />
                        <p
                          id="error-nombre"
                          className="mm-field-error mt-1.5 items-center gap-1.5 text-xs text-red-300"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Ingresá tu nombre (mínimo 2 letras).</span>
                        </p>
                      </div>

                      {/* Rubro / Marca */}
                      <div>
                        <label
                          htmlFor="contacto-marca"
                          className="mb-1.5 block text-xs font-medium text-slate-200"
                        >
                          Rubro / Marca *
                        </label>
                        <input
                          id="contacto-marca"
                          name="marca"
                          type="text"
                          required
                          minLength={2}
                          autoComplete="organization"
                          placeholder="Ej. Moda, Bakery, Estudio"
                          data-label="Rubro o Marca"
                          value={formData.marca}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          aria-invalid={invalidFields.marca ? 'true' : 'false'}
                          aria-describedby={
                            invalidFields.marca ? 'error-marca' : undefined
                          }
                          className={`mm-input w-full rounded-xl border border-white/14 bg-white/[0.05] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition focus:border-[#4F52F2] focus:bg-white/[0.08] focus:outline-none ${
                            invalidFields.marca ? 'is-invalid' : ''
                          }`}
                        />
                        <p
                          id="error-marca"
                          className="mm-field-error mt-1.5 items-center gap-1.5 text-xs text-red-300"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Indicá el nombre de tu marca o rubro.</span>
                        </p>
                      </div>
                    </div>

                    {/* Qué necesitás */}
                    <div>
                      <label
                        htmlFor="contacto-servicio"
                        className="mb-1.5 block text-xs font-medium text-slate-200"
                      >
                        ¿Qué necesitás? *
                      </label>
                      <select
                        id="contacto-servicio"
                        name="servicio"
                        required
                        data-label="Qué necesitás"
                        value={formData.servicio}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={invalidFields.servicio ? 'true' : 'false'}
                        aria-describedby={
                          invalidFields.servicio ? 'error-servicio' : undefined
                        }
                        className={`mm-input w-full rounded-xl border border-white/14 bg-[#0D0E1B] px-4 py-3 text-sm text-white transition focus:border-[#4F52F2] focus:outline-none ${
                          invalidFields.servicio ? 'is-invalid' : ''
                        }`}
                      >
                        <option value="" disabled>
                          Seleccioná una opción...
                        </option>
                        {CONTACT_CONTENT.serviceOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      <p
                        id="error-servicio"
                        className="mm-field-error mt-1.5 items-center gap-1.5 text-xs text-red-300"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Elegí el tipo de proyecto que buscás.</span>
                      </p>
                    </div>

                    {/* Mensaje */}
                    <div>
                      <label
                        htmlFor="contacto-mensaje"
                        className="mb-1.5 block text-xs font-medium text-slate-200"
                      >
                        Mensaje *
                      </label>
                      <textarea
                        id="contacto-mensaje"
                        name="mensaje"
                        rows={3}
                        required
                        minLength={10}
                        placeholder="Contame brevemente tu idea, objetivos o si ya tenés Instagram/web..."
                        data-label="Mensaje"
                        value={formData.mensaje}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={invalidFields.mensaje ? 'true' : 'false'}
                        aria-describedby={
                          invalidFields.mensaje ? 'error-mensaje' : undefined
                        }
                        className={`mm-input w-full resize-none rounded-xl border border-white/14 bg-white/[0.05] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition focus:border-[#4F52F2] focus:bg-white/[0.08] focus:outline-none ${
                          invalidFields.mensaje ? 'is-invalid' : ''
                        }`}
                      />
                      <p
                        id="error-mensaje"
                        className="mm-field-error mt-1.5 items-center gap-1.5 text-xs text-red-300"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Contame un poquito más sobre tu idea (al menos 10 caracteres).</span>
                      </p>
                    </div>

                    <button
                      type="submit"
                      className="btn-mm-primary flex w-full items-center justify-center gap-2.5 rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-white"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      <span>Enviar consulta por WhatsApp</span>
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer negro profundo #06060D */}
      <footer className="border-t border-white/[0.08] bg-[#06060D] pt-14 pb-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-12 md:items-start">
            {/* Marca */}
            <div className="md:col-span-5">
              <a
                href="#inicio"
                aria-label={`${SITE_CONFIG.brandName} — Inicio`}
                className="inline-flex items-center gap-3"
              >
                <LogoMM className="h-9 w-auto" />
                <span className="font-display text-sm font-bold tracking-[0.18em] text-white uppercase">
                  MM | Diseño Web
                </span>
              </a>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
                Diseño web estratégico e identidad visual magnética para marcas que buscan destacar con una presencia online moderna y profesional.
              </p>
            </div>

            {/* Navegación rápida */}
            <div className="md:col-span-3">
              <p className="text-xs font-semibold tracking-[0.16em] text-slate-400 uppercase">
                Secciones
              </p>
              <ul className="mt-4 space-y-2.5">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-slate-300 transition hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Canales directos */}
            <div className="md:col-span-4">
              <p className="text-xs font-semibold tracking-[0.16em] text-slate-400 uppercase">
                Conectemos
              </p>
              <div className="mt-4 space-y-3">
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-sm text-slate-300 transition hover:text-white"
                >
                  <Instagram className="h-4 w-4 text-[#818CF8]" aria-hidden="true" />
                  <span>Instagram · {SITE_CONFIG.instagramHandle}</span>
                </a>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-center gap-2.5 text-sm text-slate-300 transition hover:text-white"
                >
                  <Mail className="h-4 w-4 text-[#818CF8]" aria-hidden="true" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
                <div className="pt-2">
                  <a
                    href={getWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-semibold text-white transition hover:border-[#4F52F2] hover:bg-[#2B2ED4]"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5" />
                    <span>WhatsApp · {SITE_CONFIG.whatsappDisplay}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-3 border-t border-white/[0.07] pt-7 text-xs text-slate-500 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {SITE_CONFIG.brandName} — {SITE_CONFIG.founderName}. Todos los derechos reservados.
            </p>
            <p>{SITE_CONFIG.location}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
