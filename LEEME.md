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

**El dominio.** La web se publica en `https://martacobovet.com/`, y todas las direcciones
del `canonical`, del `hreflang`, del `sitemap.xml` y del `robots.txt` apuntan ahí.
Comprobado: 155 direcciones, todas correctas.

**Cómo se publica.** La sirve GitHub Pages desde el repositorio
`NataliaVilNov/MartaCoboVet`, rama `main`. Quien manda sobre el dominio es el archivo
`CNAME` de la raíz: contiene una sola línea con `martacobovet.com`.

Si algún día cambia el dominio hay que tocar tres cosas, y las tres o no sirve de nada:

1. El archivo `CNAME`.
2. Las 155 direcciones de los 14 HTML, el `sitemap.xml` y el `robots.txt`.
3. El DNS del dominio nuevo, apuntando a GitHub Pages.

De `https` y de redirigir `www.martacobovet.com` al dominio sin `www` se encarga
GitHub Pages por su cuenta, no hay que configurarlo.

**Google Search Console.** La web está dada de alta como propiedad de dominio
(`sc-domain:martacobovet.com`), verificada por DNS, así que cubre también las
versiones con `www` y con `http`.

El 23 de diciembre de 2026 se envió el sitemap (`https://martacobovet.com/sitemap.xml`,
estado Correcto, 14 páginas descubiertas) y se pidió la indexación de diez páginas.
Google admite **diez peticiones al día**; ese día se agotaron. Las cuatro que faltan
las encontrará por el sitemap, sin hacer nada.

Antes de eso Google solo conocía cinco direcciones de la web, con una sola indexada.
El motivo que daba, "página alternativa con etiqueta canónica adecuada", era el
rastro del dominio que no existía. Si vuelve a aparecer ese aviso después de un
cambio, lo primero que hay que mirar es el `canonical` y el `CNAME`.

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

**Zonas.** Las paginas hablan de Espana y Europa, sin enumerar comunidades. En la
pagina de precompra la cobertura se ensena con un mapa, no con una lista.

Las comunidades solo siguen apareciendo en dos sitios que el visitante no lee, y que
son los que trabajan para las busquedas con nombre de sitio:

- La descripcion de `precompra.html` y de `horse-pre-purchase-examination-spain.html`,
  que es el texto que sale debajo del titulo en los resultados de Google.
- El campo `areaServed` de los datos estructurados de las 14 paginas.

Si tampoco se quieren ahi, se borran de esos dos sitios y la web deja de nombrarlas
por completo, a costa de perder posiciones en busquedas del tipo
"precompra caballos Andalucia".

## El mapa de la pagina de precompra

El mapa va escrito dentro del HTML, no es una imagen enlazada, para que coja los
colores de la web. Esta en `precompra.html` y en la version inglesa, dentro de un
`<svg class="es-map">`, y hay una copia suelta en `assets/mapa-espana-provincias.svg`.

Lo dibuja el guion `gen_mapa.py`, que no se publica. Parte de coordenadas reales de
latitud y longitud: el contorno de la peninsula, Baleares y Canarias, y las 50
capitales de provincia. No lleva las fronteras entre provincias, porque para eso hace
falta un archivo de cartografia que no habia manera de descargar; cada provincia se
marca con un punto dorado, y al pasar el raton por encima sale su nombre.

Para cambiar los colores se tocan estas reglas de `assets/site.css`:

- `.es-land path`, el relleno y el trazo de la costa.
- `.es-dots circle`, los puntos de las provincias.
- `.es-inset`, el recuadro de Canarias.

## Fotos

Las imágenes están en `assets/` en formato `.webp`, con nombres descriptivos
(`termografia.webp`, `flexiones-cojeras.webp`, etc.). Las parejas de fotos se
muestran siempre en dos columnas, también en móvil.

Quedan sin usar, por si hacen falta más adelante: `diagnostico-movil.webp`,
`fisioterapia-quiropraxia.webp`, `precompra.webp` y `seguimiento-clinico.webp`.

## Navegacion de la pagina de servicios

Debajo del titulo "Servicios" hay una lista de areas en la que cada palabra es un
enlace que baja a su apartado. Los apartados llevan `id="ortopedia"`, `id="tratamiento"`,
`id="medicina"` e `id="precompra"` (en ingles, `orthopaedics`, `treatment`, `medicine`
y `pre-purchase`). Si se renombra o se mueve un apartado hay que revisar los enlaces
de esa lista, que estan en el bloque `<ul class="hero-areas area-nav">`.

La regla `section[id]{scroll-margin-top}` de `assets/site.css` es la que evita que la
cabecera fija tape el titulo al llegar.
