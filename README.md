# MM | Diseño Web — Sitio Oficial (`@mm.webs`)

Sitio web oficial de **MM | Diseño Web**, diseñado y desarrollado con **React + Vite + Tailwind CSS + Framer Motion + Lucide Icons**.

---

## Cómo editar tus textos, precios, proyectos y contacto

Todo el contenido editable está centralizado en un solo archivo bien comentado en español:

- **[`src/data/siteContent.js`](./src/data/siteContent.js)**
  - `SITE_CONFIG.whatsappNumber`: reemplazá por tu número de WhatsApp real con código de país (sin `+` ni espacios, ej. `5491112345678`).
  - `SITE_CONFIG.email`: reemplazá `contacto@mmwebs.com` por tu correo definitivo.
  - `PORTFOLIO_CONTENT.projects`: actualizá los títulos, categorías, descripciones y rutas de imagen de tus proyectos reales.
  - `SERVICES_CONTENT`, `PROCESS_CONTENT`, `FAQ_CONTENT`: editá textos o agregá ítems cuando quieras.

### Cómo reemplazar las imágenes

Colocá tus archivos dentro de la carpeta **`public/assets/`**:

- `public/assets/maika.jpg` — Tu foto para la sección **"Sobre Mí"** (recomendado proporción vertical `4:5`, ej. `800x1000px`).
- `public/assets/proyecto-bakery.jpg` — Muestra proyecto gastronómico/bakery.
- `public/assets/proyecto-indumentaria.jpg` — Muestra proyecto indumentaria/catálogo.
- `public/assets/proyecto-servicios.jpg` — Muestra landing de servicios profesionales.

---

## Comandos principales

```bash
# Instalar dependencias (solo la primera vez)
npm install

# Iniciar entorno local de desarrollo
npm run dev

# Generar versión final lista para publicar (carpeta dist/)
npm run build
```
