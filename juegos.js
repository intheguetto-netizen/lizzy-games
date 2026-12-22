/* ============================================================
   LIZZY GAMES: aquí está todo lo que sale en la web.
   Para añadir un juego: copia un bloque { ... }, pégalo al final
   de la lista y cambia los textos. No hace falta tocar nada más:
   las viñetas, la cuenta, los filtros y el QR se hacen solos.
   Los pasos, con un ejemplo, están en README.md.
   ============================================================ */

const WEB = "https://intheguetto-netizen.github.io/lizzy-games/";
const JUEGOS = "https://intheguetto-netizen.github.io/";

/* Temas para los filtros. Un filtro solo aparece si algún juego lo usa. */
const TEMAS = {
  multiplicacion: { es: "Multiplicación", en: "Multiplication" },
  division:       { es: "División",       en: "Division" },
  fracciones:     { es: "Fracciones",     en: "Fractions" },
  area:           { es: "Área",           en: "Area" }
};

/* Cada sección es una página de cómic con sus viñetas. Ahora solo hay una.
   Para añadir "algo más" (recursos, vídeos, fichas...), copia la sección entera. */
const SECCIONES = [
  {
    id: "juegos",
    nombre: { es: "Juegos", en: "Games" },
    unidad: { es: ["juego", "juegos"], en: ["game", "games"] },
    boton:  { es: "Jugar", en: "Play" },
    items: [
      {
        id: "samurai-pizza",
        nombre: { es: "Samurai Pizza", en: "Samurai Pizza" },
        frase: { es: "Corta pizzas en partes iguales y sube de cinturón en la academia samurái.",
                 en: "Cut pizzas into equal parts and earn your next belt at the samurai academy." },
        texto: { es: "Una academia de samuráis pizzeros. Del cinturón blanco al negro, cada prueba se gana con fracciones: montar la masa que piden, cortar al vuelo, sacar la pizza en su punto exacto de la recta numérica y repartir entre amigos.",
                 en: "An academy for pizza-making samurai. From white belt to black, every trial is won with fractions: build the pizza that was ordered, slice it in mid-air, take it out at the right point on the number line and share it fairly." },
        enlace: { es: JUEGOS + "samurai-pizza/", en: JUEGOS + "samurai-pizza/" },
        imagen: "img/icono-samurai-pizza.webp",
        avance: "video/avance-samurai-pizza.mp4",
        temas: ["fracciones"],
        curso: { es: "3.º", en: "Grade 3" },
        idiomas: { es: "Español, inglés, japonés e italiano", en: "Spanish, English, Japanese and Italian" },
        estandares: "3.NF.1, 3.NF.2, 3.NF.3, 3.G.2",
        licencia: "CC BY-NC-SA 4.0"
      },
      {
        id: "multiplication-dash",
        nombre: { es: "Multiplication Dash", en: "Multiplication Dash" },
        frase: { es: "Corre, salta y elige el carril con el resultado correcto.",
                 en: "Run, jump and pick the lane with the right answer." },
        texto: { es: "El camino se divide en tres y solo sigue abierto el carril con la respuesta correcta. Hay cinco hojas de cálculo que se abren jugando y otra que prepara el maestro con las tablas de la semana. Se juega entero con la barra espaciadora.",
                 en: "The track splits three ways and only the lane with the right answer stays open. Five sheets of facts unlock as you play, and teachers can build a sixth with this week's tables. The whole game runs on the space bar." },
        enlace: { es: JUEGOS + "multiplication-dash/", en: JUEGOS + "multiplication-dash/" },
        imagen: "img/icono-multiplication-dash.webp",
        avance: "video/avance-multiplication-dash.mp4",
        temas: ["multiplicacion", "division"],
        curso: { es: "3.º a 6.º", en: "Grades 3 to 6" },
        idiomas: { es: "Inglés, español y catalán", en: "English, Spanish and Catalan" },
        estandares: "3.OA.7, 4.NBT.5",
        licencia: "CC BY-NC-SA 4.0"
      },
      {
        id: "que-quepa",
        nombre: { es: "¡Que Quepa!", en: "Make It Fit!" },
        frase: { es: "Calcula cuántas casillas ocupa cada mueble y haz que todo quepa en el camión.",
                 en: "Work out how many squares each piece of furniture covers and fit it all in the truck." },
        texto: { es: "Una empresa de mudanzas con inquilinos muy raros. Para llevarte un mueble tienes que calcular su área; después hay que encajarlo todo en el camión, de una furgoneta a un mega camión de 120 casillas. Pueden jugar dos en el mismo teclado.",
                 en: "A moving company with very odd customers. To pick up a piece of furniture you work out its area; then everything has to fit in the truck, from a small van to a 120-square mega truck. Two can play on one keyboard." },
        enlace: { es: JUEGOS + "que-quepa/", en: JUEGOS + "que-quepa/" },
        guia: JUEGOS + "que-quepa/maestros.html",
        imagen: "img/icono-que-quepa.webp",
        avance: "video/avance-que-quepa.mp4",
        video: { es: "video/que-quepa-es.mp4", en: "video/que-quepa-en.mp4" },
        temas: ["area", "multiplicacion"],
        curso: { es: "3.º y 4.º", en: "Grades 3 and 4" },
        idiomas: { es: "Español, inglés y chino (cantonés)", en: "Spanish, English and Chinese (Cantonese)" },
        estandares: "3.MD.C.5–7, 3.OA.C.7, 3.OA.D.8, 4.MD.A.3",
        licencia: "CC BY-NC 4.0"
      },
      {
        id: "parcelas",
        nombre: { es: "Parcelas", en: "Array Acres" },
        frase: { es: "Reparte la granja en filas y columnas hasta que cuadre cada cartel.",
                 en: "Split the farm into rows and columns until every sign adds up." },
        texto: { es: "Cada cartel dice cuántas plantas lleva su parcela: filas × columnas. Son 75 granjas en 3D y cada una tiene una sola solución, así que se resuelven pensando, sin adivinar. Cuando aciertas, la cosecha crece fila por fila.",
                 en: "Each sign says how many plants its plot holds: rows × columns. There are 75 farms in 3D and each has exactly one solution, so you solve them by reasoning, not guessing. Get it right and the crops grow row by row." },
        enlace: { es: JUEGOS + "parcelas/", en: JUEGOS + "parcelas/" },
        guia: JUEGOS + "parcelas/docs/maestros.html",
        imagen: "img/icono-parcelas.webp",
        avance: "video/avance-parcelas.mp4",
        temas: ["multiplicacion", "area"],
        curso: { es: "3.º y 4.º", en: "Grades 3 and 4" },
        idiomas: { es: "Español e inglés", en: "Spanish and English" },
        estandares: "3.OA.A.1, 3.OA.B.5, 3.MD.C.7, 4.OA.B.4",
        licencia: "CC BY-NC 4.0"
      },
      {
        id: "pollo-delivery",
        nombre: { es: "Pollo Delivery", en: "Pollo Delivery" },
        frase: { es: "Llena cartones de huevos y repártelos en bici sin romper ni uno.",
                 en: "Pack egg cartons and deliver them by bike without cracking a single one." },
        texto: { es: "Un pollo repartidor dibujado por un alumno de 3.º. Recoges huevos con los múltiplos de una tabla, montas cartones en filas y columnas y los repartes por diez ciudades. Al final de cada una espera una guerra de huevos contra el jefe.",
                 en: "A delivery chicken drawn by a third grader. Collect eggs with the multiples of a times table, pack cartons in rows and columns and deliver them across ten cities. Each one ends in an egg fight with the boss." },
        enlace: { es: JUEGOS + "pollo-delivery/", en: JUEGOS + "pollo-delivery/" },
        imagen: "img/icono-pollo-delivery.webp",
        avance: "video/avance-pollo-delivery.mp4",
        temas: ["multiplicacion"],
        curso: { es: "3.º", en: "Grade 3" },
        idiomas: { es: "Español e inglés", en: "Spanish and English" }
      },
      {
        id: "engine7",
        nombre: { es: "Bomberos Unidad 7", en: "Engine 7" },
        frase: { es: "Apaga incendios y rescata a la gente: cada decisión es una cuenta.",
                 en: "Put out fires and rescue people: every decision is a math problem." },
        texto: { es: "Un turno en el parque de bomberos: la hora de llegada, el agua que queda en el tanque, el material que cabe en el camión. Son ocho emergencias, para uno o dos jugadores. Se juega con teclado, y con «Partida rápida» se prueba en unos minutos.",
                 en: "A shift at the fire station: the arrival time, the water left in the tank, the gear that fits in the truck. Eight emergencies for one or two players. It's played on a keyboard, and Quick Play lets you try it in a few minutes." },
        enlace: { es: JUEGOS + "engine7/", en: JUEGOS + "engine7/en.html" },
        guia: JUEGOS + "engine7/maestros.html",
        imagen: "img/icono-engine7.webp",
        avance: "video/avance-engine7.mp4",
        video: { es: "video/engine7-es.mp4", en: "video/engine7-en.mp4" },
        temas: ["multiplicacion", "division", "fracciones", "area"],
        curso: { es: "3.º", en: "Grade 3" },
        idiomas: { es: "Español e inglés", en: "Spanish and English" },
        estandares: "3.OA.A.2–4, 3.OA.C.7, 3.NF.A.1, 3.NF.A.3, 3.MD.A–C",
        licencia: "CC BY-NC 4.0"
      }
    ]
  }
];
