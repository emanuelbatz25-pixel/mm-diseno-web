import { getWhatsAppLink } from '../data/siteContent';
import WhatsAppIcon from './WhatsAppIcon';

/**
 * Botón flotante discreto de WhatsApp en la esquina inferior derecha
 */
export default function WhatsAppFloat() {
  return (
    <a
      href={getWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Coordinar diseño por WhatsApp"
      className="group fixed right-5 bottom-5 z-40 flex items-center gap-2.5 rounded-full border border-white/15 bg-[#0B0B14]/92 p-3.5 text-white shadow-[0_14px_35px_-8px_rgba(43,46,212,0.75)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#4F52F2]/70 hover:bg-[#2B2ED4] sm:right-7 sm:bottom-7"
    >
      <WhatsAppIcon className="h-5 w-5 shrink-0" />
      <span className="max-w-0 overflow-hidden text-xs font-semibold whitespace-nowrap opacity-0 transition-all duration-300 group-hover:max-w-[10rem] group-hover:pr-1 group-hover:opacity-100">
        Coordinar por WhatsApp
      </span>
    </a>
  );
}
