/**
 * Monograma minimalista MM — Dos letras M geométricas escalonadas/superpuestas
 * Reutilizable en Navbar, Footer y elementos de marca.
 */
export default function LogoMM({ className = 'h-9 w-auto', variant = 'light' }) {
  const primaryFill = variant === 'light' ? '#FFFFFF' : '#06060D';
  const accentFill = variant === 'light' ? '#FFFFFF' : '#2B2ED4';

  return (
    <svg
      viewBox="0 0 64 46"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Primera M (superior izquierda) */}
      <path
        d="M3 33V5H9.2L19.5 21.8L29.8 5H36V33H30.4V14.4L20.9 29.6H18.1L8.6 14.4V33H3Z"
        fill={primaryFill}
      />
      {/* Segunda M escalonada/superpuesta (inferior derecha) */}
      <path
        d="M27 41V13H33.2L43.5 29.8L53.8 13H60V41H54.4V22.4L44.9 37.6H42.1L32.6 22.4V41H27Z"
        fill={accentFill}
        fillOpacity={variant === 'light' ? '0.78' : '0.92'}
      />
      {/* Acento cobalto eléctrico sutil en el punto de intersección */}
      <rect x="27" y="13" width="5.6" height="20" fill="#2B2ED4" fillOpacity="0.45" />
    </svg>
  );
}
