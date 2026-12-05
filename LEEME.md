# Notas de mantenimiento

## Testimonios

La sección ya está maquetada y con estilos, pero está **oculta** hasta que haya frases
reales. Está al final de `sobre-mi.html` (español) y de `sobre-mi.en.html` (inglés).

Para activarla:

1. Abre el archivo y busca `TESTIMONIOS` al final, justo antes de `</main>`.
2. Borra la primera línea del comentario (la que empieza por `<!--`) y la última
   (la que termina en `-->`).
3. Deja un bloque `<figure>` por cada testimonio. Dentro de cada uno:
   - `<blockquote>` es la frase.
   - `<b>` es el nombre.
   - El texto que va detrás del `</b>` es la disciplina y la ciudad.

Ejemplo de un testimonio:

```html
<figure>
  <blockquote>Marta encontró el origen de la cojera en la primera visita.</blockquote>
  <figcaption><b>Nombre Apellido</b>Jinete de salto (Badajoz)</figcaption>
</figure>
```

Pide siempre permiso a la persona antes de publicar su nombre.

## Teléfono y WhatsApp

El número `+34 653 38 86 66` aparece en:

- El botón flotante de WhatsApp, al final de cada página (`class="wa-float"`).
- La página de contacto (`contacto.html` y `contacto.en.html`).
- Los datos estructurados (`telephone`) de la cabecera de cada página.
- El botón de WhatsApp al final de `servicios.html` y `servicios.en.html`.

Si cambia el número hay que sustituirlo en los cuatro sitios. En los enlaces
`wa.me` va sin espacios ni símbolos: `34653388666`.

## Correo electrónico

La web todavía no muestra ningún correo. Si se quiere añadir, el sitio es la lista
de contacto de `contacto.html` y `contacto.en.html`, junto a WhatsApp y teléfono.

## Posicionamiento en Google

Lo que ya lleva la web:

- `robots.txt` y `sitemap.xml` con las 14 páginas, fecha y alternativas de idioma.
- Etiqueta `canonical` y `hreflang` (es, en, x-default) en cada página.
- Datos estructurados: ficha veterinaria en todas las páginas, servicio de precompra
  y preguntas frecuentes en las dos páginas de precompra.
- Un título y una descripción distintos en cada página.

**El dominio.** La web se publica en `https://martacobo.vet/`, y todas las direcciones
del `canonical`, del `hreflang`, del `sitemap.xml` y del `robots.txt` ya apuntan ahí.
Comprobado: 157 direcciones, todas correctas. Si algún día cambia el dominio hay que
sustituirlo en los 14 HTML y en esos dos archivos, porque si no Google indexa una
dirección que no existe.

**Al subirla al alojamiento**, tres ajustes que no están en los archivos:

1. Forzar `https`. Si la web responde también por `http` sin redirigir, Google ve dos
   webs distintas con el mismo contenido.
2. Redirigir `www.martacobo.vet` a `martacobo.vet`, que es la forma sin `www` que usan
   todos los `canonical`. Si las dos responden sin redirección, pasa lo mismo.
3. Comprobar que `https://martacobo.vet/` enseña la página de inicio sin que haga falta
   escribir `index.html`, porque esa es la dirección que declara el `canonical`.

**Lo que no se arregla desde la web.** Para que la llamen por búsquedas del tipo
"examen precompra caballos" pesa tanto o más lo de fuera:

1. Crear el perfil de empresa de Google (Google Business Profile) con la actividad,
   la zona de trabajo, el teléfono y fotos. Es gratis y es la palanca más grande
   para las búsquedas con ciudad o provincia.
2. Dar de alta la web en Google Search Console y enviar el `sitemap.xml`.
3. Enlaces desde otras webs: federaciones, clubes, criadores, portales de venta de
   caballos, la web del compañero que ya le manda clientes, y el enlace en la
   biografía de Instagram.
4. Reseñas de clientes en el perfil de Google.
5. Tiempo. Un dominio nuevo tarda meses en coger posiciones, así que cuanto antes
   se publique, antes empieza a contar.

**Zonas.** La web no se presenta como un servicio local de Badajoz: todas las páginas
hablan primero de toda España, y Badajoz aparece solo como punto de partida. Las
comunidades nombradas son Andalucía, Castilla y León, Castilla-La Mancha, la Comunidad
de Madrid y Extremadura, más el resto de España y Europa.

Aparecen en cuatro sitios:

- La lista "Dónde me desplazo" de `precompra.html` y de la versión inglesa, que además
  nombra provincias (Sevilla, Córdoba, Huelva, Salamanca, Valladolid, Toledo, Ciudad Real,
  Badajoz y Cáceres). Son las palabras que la sacan en búsquedas con nombre de sitio, así
  que si se añade o se quita una comunidad conviene añadir o quitar sus provincias aquí.
- La pregunta "¿Dónde se hace el examen?". Si se cambia ese texto hay que cambiarlo también
  en el bloque de datos estructurados `FAQPage` de la misma página, porque Google exige que
  coincidan palabra por palabra.
- El campo `areaServed` de los datos estructurados de las 14 páginas.
- Las descripciones de inicio, servicios, contacto y sobre mí.

## Fotos

Las imágenes están en `assets/` en formato `.webp`, con nombres descriptivos
(`termografia.webp`, `flexiones-cojeras.webp`, etc.). Las parejas de fotos se
muestran siempre en dos columnas, también en móvil.

Quedan sin usar, por si hacen falta más adelante: `diagnostico-movil.webp`,
`fisioterapia-quiropraxia.webp`, `precompra.webp` y `seguimiento-clinico.webp`.
