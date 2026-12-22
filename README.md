# Lizzy Games

La web con todos los juegos de Xavi: **https://intheguetto-netizen.github.io/lizzy-games/**

## Añadir un juego

1. Guarda el icono del juego en `img/` (cuadrado, 900 × 900, `.webp`, `.png` o `.jpg`). Si tienes un vídeo corto del juego en marcha, guárdalo en `video/` (cuadrado, sin sonido, unos 8 segundos, `.mp4`): es lo que se ve al pasar el ratón.
2. Abre `juegos.js`, copia este bloque al final de la lista `items` (con una coma detrás del juego anterior) y cambia los textos:

```js
{
  id: "mi-juego",                       // sin espacios ni acentos
  nombre: { es: "Mi juego", en: "My game" },
  frase:  { es: "Una frase corta.", en: "One short sentence." },
  texto:  { es: "Dos o tres frases para la ficha.", en: "Two or three sentences." },
  enlace: { es: JUEGOS + "mi-juego/", en: JUEGOS + "mi-juego/" },
  imagen: "img/icono-mi-juego.webp",
  avance: "video/avance-mi-juego.mp4",  // opcional: se ve al pasar el ratón
  temas: ["division"],                  // multiplicacion, division, fracciones, area
  curso:   { es: "3.º", en: "Grade 3" },
  idiomas: { es: "Español e inglés", en: "Spanish and English" },
  // Opcionales:
  // guia: JUEGOS + "mi-juego/maestros.html",
  // video: { es: "video/mi-juego-es.mp4", en: "video/mi-juego-en.mp4" },
  // estandares: "3.OA.A.2",
  // licencia: "CC BY-NC 4.0"
}
```

Las viñetas, la cuenta (2 × 3 + 1 = 7), los filtros y el código QR se actualizan solos. Para un tema nuevo, añádelo también a `TEMAS`.

## Añadir algo más que juegos

En `juegos.js`, `SECCIONES` es una lista. Añade otra sección (recursos, fichas, vídeos) y saldrá debajo con su título, sus viñetas y su enlace en el menú:

```js
{
  id: "recursos",
  nombre: { es: "Recursos", en: "Resources" },
  unidad: { es: ["recurso", "recursos"], en: ["resource", "resources"] },
  boton:  { es: "Abrir", en: "Open" },
  hueco:  { es: "Aquí va el siguiente recurso", en: "The next resource goes here" },
  items: [ /* bloques como los de los juegos */ ]
}
```

## Archivos

| Archivo | Qué es |
|---|---|
| `juegos.js` | Los juegos y sus textos. Es lo único que hay que tocar |
| `index.html`, `estilo.css`, `web.js` | La página |
| `img/`, `video/`, `fonts/` | Imágenes, vídeos de demostración y fuentes |
| `vendor/qrcode.js` | Generador de QR (Kazuhiko Arase, licencia MIT) |

Fuentes: Rye y Atkinson Hyperlegible (SIL Open Font License).
