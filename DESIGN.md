# Sistema de Diseño — Portal Geoestadístico

Guía visual y de estilos CSS para mantener coherencia en todo el sitio. Complementa las reglas generales de `AGENTS.md`.

## 1. Identidad y tono visual

- **Contexto:** Portal oficial de una repartición pública (Dirección de Estadística de la Provincia de Tucumán).
- **Lenguaje visual unificado:** Estética **técnico-contemporánea** en todo el portal — sensación de plataforma SIG / portal de datos moderno, con paneles definidos, profundidad sutil y guiños cartográficos discretos, permitiendo acentos técnicos puntuales donde el contenido lo pide (ej. bloques de consola para endpoints OGC o escalas temáticas en visualizadores).
- **Qué evitar (referencia negativa):** NO replicar la estética plana, rígida y anticuada de portales públicos viejos (como `estadistica.tucuman.gov.ar` en Joomla/Artisteer), ni caer en decoraciones estridentes (gradientes multicolor, neón, *blobs*, bordes tipo píldora o animaciones exageradas).
- **Superficies y profundidad:** Tarjetas y paneles blancos sobre fondo celeste suave (`--clr-light-blue`), borde fino azulado, radio discreto (`4–8px`, tokens `--border-radius-1` a `--border-radius-2`) y sombra suave que se eleva en hover con micro-interacción clara (ej. desplazamiento sutil, flecha `→` o inversión de ícono).
- **Fondos, gradientes y guiños cartográficos:** Se permiten superposiciones azul/cian muy sutiles (dentro de la misma familia cromática) y retícula cartográfica fina en heroes y paneles; prohibidos los gradientes multicolor o decorativos sobre tarjetas y botones.
- **Densidad visual:** Equilibrada según el rol de la vista — aire generoso en portadas y catálogos (Inicio, Mapoteca, Geoservicios, Aplicaciones) y densidad funcional compacta en herramientas interactivas (visualizadores como IPMH).

## 2. Paleta de colores

Definida en `:root` dentro de `static/css/style.css` (gama fría/institucional ampliada por eje temático, sin rojo ni amarillo):

| Token | Valor | Uso |
| --- | --- | --- |
| `--clr-blue` / `--clr-light-blue` | `#005ca2` / `#e8f4fa` | Marca principal del portal y eje **Mapoteca** |
| `--clr-teal` / `--clr-teal-soft` | `#0d7c7b` / `#e6f5f4` | Eje **Geoservicios OGC** (y protocolo WFS) |
| `--clr-indigo` / `--clr-indigo-soft` | `#3b4fa8` / `#eef0fb` | Eje **Visor Interactivo** |
| `--clr-emerald` / `--clr-emerald-soft` | `#1b7a58` / `#e8f5ef` | Eje **Aplicaciones / Visualizadores** (y estado Copiado) |
| `--clr-extra-light-blue` | `#cdedf7` | Acentos luminosos sobre fondos oscuros y retículas |
| `--clr-slate-900` / `--clr-slate-600` | `#0f1f30` / `#4a6075` | Tinta principal y texto secundario (en lugar de negro puro) |
| `--clr-white` / `--clr-surface` | `#ffffff` / `#f2f6fa` | Superficies de tarjetas, paneles y lienzo general |

### Reglas de color
- **NO usar `--clr-yellow` (`#fec800`) ni tonos rojos** en la interfaz.
- Derivar sombras, bordes suaves y tonos oscuros usando `color-mix(in srgb, ...)`.
- **Excepciones cartográficas:** en aplicaciones temáticas (ej. IPMH), respetar la rampa propia del indicador (`#f1eef6`, `#d7b5d8`, `#df65b0`, `#dd1c77`, `#980043`) dentro del mapa, su leyenda y sus filtros activos.

## 3. Tipografía

- **No cambiar la tipografía:** se usa exclusivamente `Roboto` (`300`, `400`, `500`), servida localmente desde `static/fonts/`.
- Escala fluida definida en `:root` (`--fs-300` a `--fs-1000`, con ajuste en `@media (width > 760px)`).
- Incluso en visualizadores embebidos (`static/visualizadores/*/style.css`), heredar la tipografía del sitio y evitar sobrescribirla con otras fuentes.

## 4. Arquitectura CSS (`static/css/style.css`)

### Capas (`@layer`)
Respetar estrictamente el orden de capas existente:
1. `@layer reset`
2. `@layer base`
3. `@layer layout`
4. `@layer utilities`
5. `@layer components`
   - `@layer inicio`
   - `@layer mapoteca`
   - `@layer geoservicios`
   - `@layer visualizadores`

### Convenciones
- **CSS Grid** para layouts, grillas de tarjetas y posicionamiento general (usar `subgrid` para alinear elementos internos entre tarjetas hermanas).
- **Flexbox** para alineación interna (cabeceras, botones con iconos, badges, chips, breadcrumbs).
- **CSS Nesting:** anidar nuevas clases dentro de su componente padre en vez de crear selectores sueltos globales.
- **Aislamiento en aplicaciones:** los CSS propios dentro de `static/visualizadores/<app>/style.css` deben ir encapsulados dentro de `.app` (o el ID de su modal) para no contaminar el header ni estilos globales.
- **Bordes y radios:** usar `--border-radius-1` (`0.25rem` / `4px`) a `--border-radius-2` (`0.5rem` / `8px`) según la jerarquía del componente; evitar bordes muy redondeados y evitar `border: 1px solid black` o `1px dashed black` en componentes nuevos.

## 5. Componentes reutilizables existentes

- `.wrapper` (ancho máximo `1130px`, variantes `data-width="narrow"` / `"wide"`).
- `.section` (espaciado vertical, variante `data-padding="compact"`).
- `.section-header` (encabezado de sección con línea divisoria inferior sutil).
- `.mapa-card` (tarjeta reutilizable con `.mapa-preview`, `h3`, `time` y `.card-cta`; usada en Inicio, Mapoteca y Tags).
- `.breadcrumb` (ruta de navegación alineada a la izquierda con separador `›`).
- `.tags` (lista flex de chips de etiquetas con contador `.tag-count`).
- `.app-topbar` (barra superior compacta con título para visualizadores individuales).

## 6. Responsive (breakpoints de referencia)

- `< 600px`: móvil (grillas a 1 columna).
- `< 760px`: ajuste tipográfico y colapso de paneles secundarios.
- `< 860px`: sidebar de Mapoteca pasa a panel `<details>` superior; grilla de Geoservicios pasa a 1 columna.
- `< 960px`: tarjetas del Inicio pasan de 4 columnas a 2 columnas.
- `< 1120px`: layout de 3 columnas en visualizadores interactivos (IPMH) pasa a 2 columnas + panel inferior.
