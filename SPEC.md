# Especificación Funcional — Portal Geoestadístico

Define **qué debe hacer** cada sección del portal y sus reglas de negocio.

## 1. Propósito y alcance

Portal web público de la **Dirección de Estadística de la Provincia de Tucumán** (`https://estadistica.tucuman.gov.ar/geoestadistica`) orientado a centralizar y distribuir cartografía temática, geoservicios OGC y visualizadores web interactivos.

## 2. Navegación global

Configurada en `hugo.toml` bajo `[menu.main]`:
1. **Inicio** (`/`)
2. **Mapoteca** (`/mapoteca/`)
3. **Geoservicios** (`/geoservicios/`)
4. **Visor** (enlace externo: `https://www.estadistica.tucuman.gov.ar/visor/`)
5. **Aplicaciones** (`/visualizadores/`)

## 3. Secciones y requisitos funcionales

### 3.1 Inicio (`/`)
- **Hero institucional** con imagen de fondo y título del portal (`Portal Geoestadístico`), sin subtítulo adicional.
- **Accesos principales:** 4 tarjetas en grilla (`Mapoteca`, `Geoservicios`, `Visor`, `Aplicaciones`) con icono, título, descripción y enlace de ingreso.
- **Últimos mapas publicados:** muestra automáticamente los **3 mapas más recientes** pertenecientes únicamente a la sección `mapoteca`, con vista previa PDF, fecha en español y enlace al mapa + acceso a la mapoteca completa.
- **Últimas aplicaciones:** muestra hasta las **3 aplicaciones más recientes** de la sección `visualizadores`, con miniatura, fecha en español y enlace directo.

### 3.2 Mapoteca (`/mapoteca/`)
- **Menú lateral persistente (`mapotecanav`):**
  - Árbol jerárquico navegable de secciones de Mapoteca (censos, niveles geográficos, temáticas).
  - Resalta la sección activa y despliega automáticamente la rama actual.
  - En móvil se colapsa/despliega arriba del contenido.
  - Debe funcionar también en las páginas de taxonomías (`/tags/` y `/tags/<etiqueta>/`).
- **Portada (`/mapoteca/`):**
  - Hero propio.
  - Bloque **Últimas Publicaciones** limitado estrictamente a mapas de `mapoteca` (nunca incluir páginas de otras secciones como `visualizadores`).
  - Bloque **Tags** ordenado por cantidad de mayor a menor, mostrando **hasta 14 etiquetas**, con el botón `Ver todas las tags` como último `<li>` alineado abajo a la derecha apuntando a `/tags/`.
- **Subsecciones (`/mapoteca/.../`):**
  - Breadcrumb navegable.
  - Diferenciación visual entre **subcarpetas** (sin recurso PDF) y **mapas publicables** (con recurso PDF).
- **Descarga individual (`/mapoteca/.../<mapa>/`):**
  - Breadcrumb, título, fecha de publicación en español y chips de etiquetas clickeables (si el mapa posee `tags`).
  - Visor embebido del PDF con protagonismo horizontal.
  - Botón de descarga directa (`download`) y enlace secundario para abrir el PDF en nueva pestaña.
- **Taxonomías (`/tags/` y `/tags/<etiqueta>/`):**
  - `/tags/`: lista completa de todas las etiquetas ordenadas por cantidad descendente.
  - `/tags/<etiqueta>/`: listado de mapas asociados a esa etiqueta.

### 3.3 Geoservicios (`/geoservicios/`)
- **Catálogo de servicios OGC** (WMS y WFS publicados en GeoServer) alimentado desde el front matter de `content/geoservicios/_index.md`.
- **Servicios publicados actualmente:**
  - `Censo 2022` (WMS + WFS)
  - `Censo 2010` (WMS + WFS)
  - `Censo 2001` (solo **WFS**; no publica WMS)
  - `Límites` (WMS + WFS)
- **Guía de uso:** panel desplegable con pasos breves para conectar las URLs en QGIS / ArcGIS.
- **Interacción por endpoint:**
  - Distinción visual clara entre `WMS` y `WFS`.
  - Acceso directo a `GetCapabilities` en nueva pestaña.
  - Copiado de la URL al portapapeles en 1 clic con feedback en el botón y notificación flotante (*toast*).
- No incluir barra de búsqueda ni filtros de protocolo por el momento.

### 3.4 Aplicaciones (`/visualizadores/`)
- **Portada (`/visualizadores/`):** listado con tarjeta destacada horizontal para cada visualizador publicado (miniatura, etiquetas, resumen, fecha en español y botón de apertura).
- **IPMH — Privación Convergente (`/visualizadores/ipmh/`):**
  - Barra superior con título del visor (sin botón de volver adicional).
  - Comparador interactivo **Censo 2001 (izquierda) vs Censo 2022 (derecha)** con etiquetas visibles sobre el mapa, usando MapLibre GL + MapLibre Compare sobre mapa base Argenmap (IGN).
  - **Filtros combinables en vivo:** Departamento, Municipio/Comuna, Cantidad de hogares (`>=`, `=`, `<=`) y Privación Convergente % (`>=`, `=`, `<=`). Cada filtro mantiene su propio operador y actualiza el mapa inmediatamente al modificar valores si está activo.
  - **Modal metodológico** explicando privación corriente, patrimonial y convergente (fuente INDEC).
  - **Panel de datos del radio seleccionado:** al hacer clic en un radio censal muestra Privación Convergente (%), Total de hogares, Hogares con privación convergente y Departamento / Gobierno Local.
  - **Leyenda** con los 5 rangos porcentuales (0–20%, 20–40%, 40–60%, 60–80%, 80–100%).

## 4. Requisitos transversales

- **Idioma:** español (Argentina), incluyendo fechas formateadas en español (`time.Format ":date_long"`).
- **Accesibilidad básica:** atributos `alt` en imágenes, `aria-label` / `aria-current` en navegación y botones de solo icono, estados `:focus-visible`.
- **Rendimiento y simplicidad:** sitio estático generado con Hugo sin frameworks JS ni build pipelines externos.
