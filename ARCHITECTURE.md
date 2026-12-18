# Arquitectura Técnica — Portal Geoestadístico

Mapa técnico del repositorio y decisiones clave de Hugo para ubicarse rápido sin recorrer todo el árbol de archivos.

## 1. Stack y configuración

- **Generador estático:** Hugo (`v0.172+`), configurado en `hugo.toml`.
- **Base URL:** `https://estadistica.tucuman.gov.ar/geoestadistica`.
- **Idioma:** `es` / `es-AR`.
- **HTML crudo en Markdown:** `[markup.goldmark.renderer] unsafe = true` en `hugo.toml` (necesario para aplicaciones interactivas embebidas como IPMH).
- **Frontend:** HTML semántico, CSS moderno vanilla (`static/css/style.css`) y JS vanilla (`static/js/`).
- **Librerías por CDN:** únicamente `maplibre-gl` y `@maplibre/maplibre-gl-compare` cargadas dentro de `/visualizadores/ipmh/`.

## 2. Estructura de carpetas

```text
.
├── hugo.toml                     # Configuración, menú principal y taxonomías
├── content/                      # Contenido Markdown y bundles con PDFs
│   ├── mapoteca/                 # Árbol de censos/temáticas (_index.md) y mapas (index.md + *.pdf)
│   ├── geoservicios/_index.md    # Datos de los servicios OGC ([[servicios]])
│   └── visualizadores/           # Aplicaciones interactivas (_index.md + <app>/index.md)
├── layouts/                      # Plantillas Go/Hugo
│   ├── index.html                # Portada del portal
│   ├── 404.html
│   ├── taxonomy.html             # Índice general de taxonomías (/tags/)
│   ├── taxonomy/tag.html         # Página de cada etiqueta (/tags/<tag>/)
│   ├── mapoteca/
│   │   ├── portada.html          # Portada /mapoteca/ (usada vía layout = 'portada')
│   │   ├── section.html          # Todas las subsecciones (_index.md) de Mapoteca
│   │   └── single.html           # Cada mapa individual (index.md) de Mapoteca
│   ├── geoservicios/section.html # Catálogo de Geoservicios
│   ├── visualizadores/
│   │   ├── section.html          # Listado de Aplicaciones
│   │   └── single.html           # Wrapper de cada aplicación individual
│   ├── partials/                 # header.html, nav.html, mapotecanav.html, footer.html
│   └── _default/                 # Fallbacks genéricos (section.html, single.html)
├── assets/images/                # Imágenes procesadas por Hugo Pipes (logos, miniaturas)
├── static/                       # Archivos copiados tal cual al build
│   ├── css/style.css             # Hoja de estilos principal (con @layer)
│   ├── fonts/                    # Fuentes locales Roboto (.woff)
│   ├── images/                   # Fondos de hero (alberdi.png, tucuman.jpg, geoservicios.png)
│   ├── js/                       # mapoteca.js, geoservicios.js
│   └── visualizadores/ipmh/      # CSS, JS y GeoJSON propios de la app IPMH
└── public/                       # Salida generada para subir al servidor (no leer ni editar)
```

## 3. Convenciones y decisiones clave de Hugo

### Bundles y selección de templates
- **`_index.md`** (*branch bundle*) → Hugo asigna `kind = "section"` y usa `layouts/<sección>/section.html`.
- **`index.md`** (*leaf bundle*) → Hugo asigna `kind = "page"` y usa `layouts/<sección>/single.html`. Los PDFs adjuntos se referencian en front matter con `[[resources]]` (`name = 'pdf'`) y se acceden vía `.Resources.GetMatch "pdf"`.
- **Portada de Mapoteca:** `content/mapoteca/_index.md` usa `layout = 'portada'` apuntando a `layouts/mapoteca/portada.html`. **No nombrar el archivo `layouts/mapoteca/mapoteca.html`**, ya que en Hugo el patrón `<sección>/<sección>.html` intercepta todas las subsecciones por encima de `section.html` / `list.html`.
- **Sin `type` manual en Mapoteca:** los `.md` dentro de `content/mapoteca/` heredan automáticamente la sección `mapoteca` sin declarar `type` en el front matter.

### Carga condicional de scripts (`layouts/partials/header.html`)
- `static/js/mapoteca.js` se carga cuando `.Section == "mapoteca"` o `.Kind` es `"taxonomy"` o `"term"` (para que el menú lateral funcione también en `/tags/`).
- `static/js/geoservicios.js` se carga únicamente cuando `.Section == "geoservicios"`.

### HTML embebido en Markdown (Goldmark)
- En archivos como `content/visualizadores/ipmh/index.md` que contienen HTML crudo, **no dejar líneas en blanco dentro de bloques HTML indentados** (4+ espacios): CommonMark cierra el bloque HTML en la línea en blanco e interpreta el siguiente bloque indentado como `<pre><code>`.

## 4. Cómo agregar contenido nuevo

- **Nuevo mapa en Mapoteca:** crear una carpeta hoja en `content/mapoteca/.../<slug>/` con `index.md` (título, fecha, `tags` opcionales y `[[resources]]` con `name = 'pdf'` y `src = '<archivo>.pdf'`) más el archivo `.pdf` al lado. No hace falta especificar `type`.
- **Nueva subsección en Mapoteca:** crear una carpeta con `_index.md` (`title`, `date`, `draft = false`).
- **Nuevo geoservicio:** agregar un bloque `[[servicios]]` en `content/geoservicios/_index.md` con `titulo`, `categoria`, `etiqueta`, `icono` (`census` | `layers` | `boundaries`), `descripcion`, y `wms` y/o `wfs`.
- **Nueva aplicación interactiva:**
  1. Crear `content/visualizadores/<slug>/index.md` con `title`, `titulo_largo`, `resumen`, `image`, `etiquetas` y el HTML de la app.
  2. Colocar su `style.css` (encapsulado en `.app`), `mapa.js` y datos (`data/*.geojson`) en `static/visualizadores/<slug>/`.
