import PlatformGuide, { guideMetadata, type Guide } from '@/components/PlatformGuide';

const guide: Guide = {
  lang: 'es',
  kind: 'ps5',
  path: '/es/dear-passengers-ps5/',
  title: 'Dear Passengers PS5, ¿se puede jugar en PlayStation 5?',
  description: 'Dear Passengers PS5 sigue sin anunciarse. Comprueba los resultados de la tienda española, la fecha de PC y qué falta para jugar con amigos de Steam.',
  heading: 'Dear Passengers PS5, ¿se puede jugar ya en la consola?',
  eyebrow: 'PlayStation 5 · Guía en español',
  intro: 'Todavía no. FLEXUS no ha anunciado Dear Passengers PS5. La fecha que circula, el primer trimestre de 2027, corresponde al juego de Windows en Steam. En la búsqueda de PlayStation Store España encontramos siete resultados y ninguno era el juego de FLEXUS.',
  imageAlt: 'Maletas que salen volando del avión en la portada de la guía de Dear Passengers PS5',
  stats: [
    ['Versión para PS5', 'Sin anunciar'],
    ['Fecha de consola', 'Sin confirmar'],
    ['Estreno en PC', 'Enero a marzo de 2027'],
  ],
  primary: ['Buscar en PlayStation Store España', 'https://store.playstation.com/es-es/search/dear%20passengers'],
  secondary: ['Consultar la fecha para PC', '/es/dear-passengers-fecha-de-lanzamiento/'],
  table: {
    title: 'Qué significa cada pista al buscar Dear Passengers PS5',
    headers: ['Lo que has visto', 'Qué indica', 'Qué debes comprobar'],
    rows: [
      ['Un tráiler en español', 'El idioma del vídeo', 'Plataformas citadas por FLEXUS'],
      ['Siete resultados en la tienda española', 'Coincidencias de búsqueda el 27 de diciembre', 'Título, edición y distribuidor'],
      ['Primer trimestre de 2027', 'Previsión para Windows', 'Fecha propia de PlayStation'],
      ['Una sala de cuatro personas', 'Límite actual del proyecto', 'Juego cruzado y cooperativo local'],
      ['Una invitación a probar el juego', 'Posible acceso restringido', 'Origen, plataforma y condiciones'],
    ],
  },
  sections: [
    {
      id: 'video',
      title: '¿Cómo sé si el vídeo de Dear Passengers PS5 que me han pasado es auténtico?',
      paragraphs: [
        'Hay dos preguntas distintas. ¿Son imágenes del juego de FLEXUS? ¿Se grabaron en una PlayStation 5? Puedes reconocer al piloto, el pasillo lleno de equipaje y la tripulación intentando servir la comida en pleno vuelo. Esas escenas te ayudan con la primera pregunta. Para resolver la segunda necesitas saber quién publicó el vídeo y qué versión enseñaba.',
        'Busca el vídeo original y lee la descripción completa. A veces el nombre de una consola aparece solo en el título que añadió otra persona al compartir el clip. Si el enlace del estudio lleva a Steam, lo que puedes comprobar allí es la edición de Windows. Los iconos de un mando tampoco identifican por sí solos la máquina que ejecuta el juego.',
        'Si quieres enviar el vídeo al grupo, incluye el enlace original y el dato que sí tienes. Por ejemplo, puedes compartir cómo se reparten las tareas de cabina sin presentar la grabación como una prueba de Dear Passengers PS5. Así tus amigos sabrán qué mirar antes de organizar la partida.',
      ],
      link: ['Ver cómo se juega y qué hace la tripulación', '/es/dear-passengers-como-jugar/'],
      caption: 'La cuadrícula del pasillo y los marcadores de colores se ven en el editor de Unity. La captura muestra el desarrollo del juego para PC.',
    },
    {
      id: 'tienda',
      title: 'Siete resultados en España y ninguna ficha del juego',
      paragraphs: [
        'El 27 de diciembre de 2026 buscamos Dear Passengers en la tienda española. Los tres primeros resultados fueron Oh Deer, Follia - Dear Father y Dear Esther: Landmark Edition. También apareció Fly Corp. Ninguno de los siete correspondía al juego de FLEXUS. La lista puede variar, así que la próxima vez conviene abrir cada coincidencia relevante.',
        'Para comprobar una supuesta ficha de Dear Passengers PS5, empieza por el título completo y el nombre de la empresa. La referencia en Steam es la aplicación 4534960, con FLEXUS en los campos de desarrollo y publicación. El número permite volver al producto correcto en Steam. No es un código de descarga de PlayStation.',
        'Ahora mira el tipo de producto. Una expansión puede incluir el nombre de otro juego en la descripción. Un título sobre aviones puede compartir la ambientación. Y una aplicación de realidad virtual con nombre parecido puede pertenecer a otro estudio. Si te ofrecen Dear Passengers PS5, pide el enlace del juego base y comprueba que mencione expresamente la consola.',
      ],
      link: ['Distinguir el juego de FLEXUS de la ficha de realidad virtual', '/es/dear-passengers-vr/'],
      caption: 'La aplicación 4534960 identifica el juego para Windows. En la tienda de Sony hay que comprobar su propia ficha.',
    },
    {
      id: 'fecha',
      title: '¿Cuándo sale Dear Passengers PS5 en España y Latinoamérica?',
      paragraphs: [
        'No hay fecha para Dear Passengers PS5 en ninguna de esas regiones. En Steam, la previsión para PC pasó de 2026 al primer trimestre de 2027. El periodo abarca enero, febrero y marzo. El 31 de marzo marca el fin del trimestre, pero FLEXUS no ha fijado ese día para el estreno.',
        'Cuando veas el juego en un calendario de lanzamientos, sigue el enlace a la fuente. Si termina en la página de Windows, comprueba si también cita un comunicado de la desarrolladora sobre PlayStation. Sin esa segunda referencia, la fecha solo sirve para seguir el lanzamiento en ordenador.',
        'El enlace de esta guía abre la tienda española. Si usas una cuenta de México, Argentina, Chile u otro país, repite la consulta en la tienda de tu región. Compara la edición y la plataforma antes de mirar el importe. Una captura con un precio en euros no te dice si la misma edición se ofrecerá en tu país ni cuánto costará allí.',
      ],
      link: ['Consultar qué se sabe del precio en cada región', '/es/precio-de-dear-passengers/'],
      caption: 'Steam sitúa el lanzamiento de Windows entre enero y marzo de 2027. Dear Passengers PS5 no tiene calendario propio.',
    },
    {
      id: 'cooperativo',
      title: '¿Podré jugar con alguien de Steam desde el sofá?',
      paragraphs: [
        'Depende de lo que queráis hacer. Para que una persona juegue en el PC y otra con Dear Passengers PS5, primero tendría que existir la versión de consola. Después haría falta confirmar que permite conectarse con la edición de Steam. El cooperativo en línea puede funcionar dentro de una sola plataforma.',
        'Si pensáis jugar a Dear Passengers PS5 en casa con dos mandos, buscad una indicación de jugadores locales o pantalla dividida. La cifra de cuatro participantes procede de las respuestas de FLEXUS del 2 de octubre. Es el máximo actual por sala y el estudio también contempla partidas en pareja. No describe cuántas personas podrían jugar ante una sola pantalla.',
        'Para un grupo de cuatro con ordenadores Windows, la opción anunciada consiste en reunirse mediante invitaciones o un código de sala. Si uno solo dispone de consola, no compréis una copia adicional de PC pensando que servirá para incluirlo. Un código de invitación no cambia las plataformas compatibles.',
      ],
      link: ['Consultar el límite de jugadores y las invitaciones', '/es/dear-passengers-cuantos-jugadores/'],
      caption: 'Una sala para cuatro personas no equivale a cuatro mandos conectados al mismo televisor.',
    },
    {
      id: 'demo',
      title: 'Cómo comprobar una descarga o una supuesta beta',
      paragraphs: [
        'Si recibes una invitación para probar el juego, empieza por la web oficial de FLEXUS. Desde allí puedes localizar el canal de Discord al que remite la desarrolladora. Comprueba si hay un anuncio que especifique plataforma, fechas, requisitos y forma de acceso. Evita introducir datos de tu cuenta en un formulario que solo se haya compartido por mensaje privado.',
        'FLEXUS tiene previsto organizar pruebas cerradas antes del estreno. Al revisar Steam no había una demo pública ni un formulario abierto para solicitar acceso a Steam Playtest. Ninguna de esas dos opciones serviría por sí sola para demostrar una prueba de Dear Passengers PS5.',
        'También puedes encontrar una experiencia de navegador creada por aficionados en esta misma web. Se juega de forma independiente y no proporciona acceso al producto comercial de FLEXUS. Haber completado un vuelo en ella no genera una reserva ni desbloquea una descarga de Dear Passengers PS5.',
      ],
      link: ['Ver el estado de la demo y las pruebas cerradas', '/es/dear-passengers-demo/'],
      caption: 'Antes de descargar una prueba, comprueba que la ficha de Steam indique FLEXUS como desarrolladora y Windows como plataforma.',
    },
    {
      id: 'idiomas',
      title: 'Una tienda en español y un juego en español son cosas distintas',
      paragraphs: [
        'Si quieres leer los avisos de los pasajeros en castellano, revisa el apartado de idiomas de la edición que te interesa. Una ficha traducida puede describir un producto cuyos menús están en inglés. La tabla de Steam actual no incluye español entre los seis idiomas de interfaz anunciados.',
        'En una futura ficha de Dear Passengers PS5 habría que comprobar por separado los textos en pantalla, los subtítulos y las voces. Si buscas específicamente español de España o de Latinoamérica, fíjate en la variedad indicada para cada apartado. No des por hecho que el idioma de una reseña o de un tráiler se repetirá en el juego.',
      ],
    },
    {
      id: 'decision',
      title: '¿Espero a la consola o sigo el estreno de PC?',
      paragraphs: [
        'Si os planteáis esperar a Dear Passengers PS5, pero todos tenéis ordenador, comparad primero los requisitos mínimos con el equipo menos potente del grupo. Revisad el modelo de tarjeta gráfica, la memoria y el sistema operativo. Cumplir el mínimo ayuda a decidir si merece la pena seguir esa versión, pero no garantiza la misma fluidez en todos los equipos.',
        'El 2 de octubre, FLEXUS explicó que por ahora se centra en Steam y que podría estudiar otras plataformas según el interés de los jugadores. Si solo tienes la consola, espera a que el estudio mencione expresamente PlayStation 5. El precio, el idioma y el juego cruzado podrían anunciarse más adelante.',
      ],
      link: ['Revisar los requisitos mínimos de Windows', '/es/dear-passengers-requisitos/'],
    },
  ],
  faq: [
    {
      question: '¿Está Dear Passengers PS5 en PlayStation Plus?',
      answer: 'No hay una incorporación al catálogo anunciada. Tampoco se ha publicado una exigencia de suscripción para jugar en línea en consola.',
    },
    {
      question: '¿Se puede reservar en formato físico?',
      answer: 'No se ha anunciado una edición en disco para PlayStation 5. Antes de dejar una señal, pide una referencia del distribuidor y contrástala con el anuncio del estudio.',
    },
    {
      question: '¿El mando DualSense confirma una versión para PS5?',
      answer: 'No. El estudio ha hablado de sus planes para admitir mandos en PC. Eso deja abierta la compatibilidad concreta con los gatillos adaptativos y la respuesta háptica.',
    },
    {
      question: '¿Habrá una actualización desde PS4?',
      answer: 'Tampoco hay una edición de PS4 anunciada. No se puede contar con una actualización entre generaciones o con la retrocompatibilidad para jugar en una PS5.',
    },
    {
      question: '¿Dónde puedo confirmar si ya se puede jugar a Dear Passengers PS5?',
      answer: 'Busca una ficha de PlayStation 5 vinculada al título de FLEXUS en la tienda de tu región. Comprueba si permite comprar o descargar el juego completo y si ya ha llegado la fecha de acceso.',
    },
  ],
  sources: [
    ['Steam en español, aplicación 4534960', 'https://store.steampowered.com/app/4534960/Dear_Passengers/?l=spanish'],
    ['PlayStation Store España', 'https://store.playstation.com/es-es/search/dear%20passengers'],
    ['Preguntas y respuestas de FLEXUS del 2 de octubre', 'https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1845383656386526'],
    ['Web del juego y canales oficiales', 'https://dearpassengers.game/'],
  ],
  related: [
    ['Noticias de la desarrolladora', '/es/dear-passengers-noticias/'],
    ['Plataformas y fecha de lanzamiento', '/es/dear-passengers-fecha-de-lanzamiento/'],
    ['Cómo comprobar una descarga', '/es/dear-passengers-descargar/'],
  ],
};

export const metadata = guideMetadata(guide);

export default function Page() {
  return <PlatformGuide guide={guide} />;
}
