import { officialUrls } from '@/lib/game-facts';

export type SpanishFaq = { question: string; answer: string };
export type SpanishSection = { id: string; kicker: string; heading: string; paragraphs: string[]; bullets?: string[] };
export type SpanishGuide = {
  slug: string;
  englishPath: string;
  modifiedDate?: string;
  verifiedDate?: string;
  keyword: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  answer: string;
  note: string;
  heroImage: string;
  heroAlt: string;
  confirmed: string[];
  unknown: string[];
  sections: SpanishSection[];
  localContext: string[];
  faqs: SpanishFaq[];
  related: string[];
};

export const spanishGuides: SpanishGuide[] = [
  {
    slug: 'dear-passengers-como-jugar', englishPath: '/dear-passengers-gameplay/',
    keyword: 'Dear Passengers cómo jugar', title: 'Dear Passengers: Cómo Jugar, Pilotar y Atender la Cabina',
    description: 'Dear Passengers cómo jugar: pilotaje, cabina, pasajeros, carga, física, clima, modo individual y cooperativo online con datos verificados.',
    eyebrow: 'GUÍA DE JUGABILIDAD · EN ESPAÑOL', h1: 'Dear Passengers: ¿cómo se juega y cómo se reparte la tripulación?',
    intro: 'La búsqueda “Dear Passengers cómo jugar” reúne dudas sobre pilotar, atender pasajeros y coordinarse con amigos. Esta guía usa la ficha oficial de Steam y escenas publicadas por FLEXUS. No convierte un corte de tráiler en una clase, un control o un sistema que el estudio todavía no ha descrito.',
    answer: 'En Dear Passengers eliges pasajeros y carga antes de despegar. Un jugador puede pilotar mientras los demás sirven comida, sujetan el equipaje y reaccionan a las turbulencias. Puedes jugar solo o en grupos de hasta cuatro personas. FLEXUS confirma que hay progresión entre vuelos.',
    note: 'La descripción de Steam confirma funciones generales. Un vídeo solo confirma lo que se ve en la escena; no demuestra una campaña, clases fijas, mejoras permanentes ni una simulación aérea completa.',
    heroImage: '/images/hero-bg.webp', heroAlt: 'Captura oficial de la cabina para la guía en español de cómo jugar Dear Passengers',
    confirmed: ['Pilotar y trabajar dentro de la cabina', 'Elegir pasajeros y carga', 'Física aplicada a personas y objetos', 'Modo individual y cooperativo online'],
    unknown: ['Cantidad y duración de las misiones', 'Lista de mejoras permanentes', 'Modelos de mando compatibles', 'Salas de más de cuatro jugadores'],
    sections: [
      { id: 'bucle', kicker: 'BUCLE DEL VUELO', heading: '¿Cómo empieza una partida de Dear Passengers?', paragraphs: [
        'La presentación oficial comienza antes del despegue. El equipo decide a quién y qué aceptar en el manifiesto. Los pasajeros complicados y la carga arriesgada pueden aumentar el pago, pero también elevan la posibilidad de problemas. La relación entre riesgo y recompensa aparece en Steam; no se han publicado contratos, monedas, niveles ni una tienda donde gastar ese dinero.',
        'Después, Dear Passengers conecta dos zonas del mismo vuelo. El puesto de pilotaje gestiona la aeronave y las condiciones del aire, mientras la cabina atiende a viajeros, sujeta equipaje y evita que varios incidentes pequeños se acumulen. Una maniobra o una turbulencia puede mover personas y objetos, de modo que la decisión del piloto afecta al trabajo en el pasillo.'
      ]},
      { id: 'cabina', kicker: 'PILOTAJE Y CABINA', heading: '¿Qué hacen el piloto y la tripulación de cabina?', paragraphs: [
        'Pilotar es una tarea confirmada y los vídeos muestran una perspectiva en primera persona. Eso no confirma listas de comprobación realistas, control aéreo, consumo detallado de combustible ni física certificada de simulador. El avión puede ser la fuente de decisiones y caos sin reproducir todos los procedimientos de una aerolínea real.',
        'En la cabina se sirven alimentos y bebidas, se controla a pasajeros y se protege la carga. No existe información oficial sobre barras de satisfacción, inventario, tipos fijos de pasajero o profesiones bloqueadas. La [[/es/dear-passengers-roles/|guía de roles]] separa tareas observables de clases inventadas.'
      ]},
      { id: 'modos', kicker: 'MODOS DE JUEGO', heading: '¿Se puede jugar solo o con amigos?', paragraphs: [
        'Steam marca “Un jugador” y “Cooperativo en línea”. Por tanto, jugar sin amigos está confirmado, pero no sabemos si una sola persona alternará entre cabina y puesto de pilotaje, tendrá ayuda controlada por el juego o recibirá objetivos adaptados. La existencia del modo individual no explica su funcionamiento.',
        'Para jugar con amigos, FLEXUS ha descrito invitaciones y códigos de sala. También ha mencionado el chat de proximidad. No se ha detallado el emparejamiento público ni se ha confirmado la pantalla dividida. Consulta [[/es/dear-passengers-cuantos-jugadores/|cuántos jugadores admite cada sala]].'
      ]},
    ],
    localContext: [
      'En búsquedas en español conviven “cómo jugar”, “gameplay” y “jugabilidad”. La primera forma pide una respuesta práctica; “jugabilidad” sirve para explicar sistemas. Dear Passengers se mantiene en inglés porque es la marca del producto.',
      'Usamos términos reconocibles en la interfaz española de Steam: “Un jugador”, “Cooperativo en línea”, “Requisitos del sistema” y “Fecha de lanzamiento”. Esta web está en español, pero Steam marca el idioma español como no disponible dentro del juego.',
      'El límite actual de cuatro personas incluye a quien abre la sala. FLEXUS lo aclaró en las preguntas y respuestas del 2 de octubre de 2026.'
    ],
    faqs: [
      { question: '¿Cómo se juega a Dear Passengers?', answer: 'Elige pasajeros y carga y reparte pilotaje, servicio de cabina y respuesta a incidentes durante el vuelo.' },
      { question: '¿Dear Passengers se puede jugar solo?', answer: 'Sí. Steam confirma modo individual, aunque no explica cómo una persona cubre todas las funciones.' },
      { question: '¿Dear Passengers es online?', answer: 'Sí. FLEXUS ha explicado cómo entrar por invitación o con un código de sala y ha mencionado el chat de proximidad.' },
      { question: '¿Es un simulador de vuelo?', answer: 'Incluye pilotaje y clima, pero el nivel de simulación no se ha publicado.' },
      { question: '¿Está disponible en español?', answer: 'No por ahora. Steam marca la interfaz, las voces y los subtítulos en español como no disponibles.' },
      { question: '¿Cuándo se podrá jugar?', answer: 'Steam prevé el lanzamiento para el primer trimestre de 2027. Aún no hay fecha exacta ni demo pública.' },
    ], related: ['juego-dear-passengers', 'dear-passengers-vr', 'dear-passengers-roles', 'dear-passengers-cuantos-jugadores', 'dear-passengers-caracteristicas-confirmadas', 'juegos-parecidos-a-dear-passengers'],
  },
  {
    modifiedDate: '2026-12-31', verifiedDate: '31 de diciembre de 2026', slug: 'dear-passengers-cuantos-jugadores', englishPath: '/dear-passengers-player-count/',
    keyword: 'Dear Passengers cuántos jugadores', title: 'Dear Passengers: Cuántos Jugadores, Cooperativo y Límite',
    description: 'Dear Passengers admite hasta cuatro jugadores online. Comprueba cómo jugar en pareja, invitar a amigos por código o volar en solitario.',
    eyebrow: 'COOPERATIVO · HASTA CUATRO JUGADORES', h1: 'Dear Passengers: ¿cuántos jugadores pueden entrar en una partida?',
    intro: '¿Hay que reunir a cuatro amigos para despegar? No. FLEXUS indica que una pareja también puede repartirse las tareas, y Steam incluye un modo para un jugador.',
    answer: 'El límite actual de Dear Passengers es de cuatro jugadores por sala, contando a quien la crea. FLEXUS ha confirmado invitaciones y códigos para entrar. El estudio explora grupos más grandes, sin prometerlos para el lanzamiento.',
    note: 'El límite procede de las respuestas de FLEXUS en Steam del 2 de octubre de 2026. No se han anunciado pantalla dividida, cooperativo local ni juego entre plataformas.',
    heroImage: '/images/hero-bg.webp', heroAlt: 'Tripulación en la cabina para explicar cuántos jugadores admite Dear Passengers',
    confirmed: ['Modo para un jugador', 'Cooperativo online de hasta cuatro personas', 'Reparto de tareas entre puesto de pilotaje y cabina'], unknown: ['Salas de más de cuatro jugadores', 'Juego entre plataformas', 'Pantalla dividida y cooperativo local', 'Emparejamiento público y ajustes de voz'],
    sections: [
      { id: 'sin-cifra', kicker: 'RESPUESTA OFICIAL', heading: '¿Cuántas plazas hay por sala?', paragraphs: [
        'La ficha de Steam distingue «Un jugador» de «Cooperativo en línea». FLEXUS concretó el número en su [[https://store.steampowered.com/news/app/4534960/view/675133527946167235|sesión de preguntas y respuestas]] del 2 de octubre. En la versión descrita por el estudio caben cuatro personas en total.',
        'Con dos jugadores, uno puede llevar el avión mientras el otro atiende la cabina. Con cuatro podéis distribuir también el servicio y la carga. Es un ejemplo de coordinación, no un requisito de clases.'
      ]},
      { id: 'cooperativo', kicker: 'COOPERATIVO ONLINE', heading: '¿Qué se sabe del multijugador de Dear Passengers?', paragraphs: [
        'La propuesta reparte trabajo: alguien pilota mientras otras personas atienden el servicio, los pasajeros, la carga y los problemas de cabina. Esto confirma coordinación entre zonas del avión, no que cada participante tenga una clase permanente ni que todas las partidas exijan una composición concreta.',
        'Podrás invitar a amigos o compartir el código de la sala. FLEXUS ha mencionado el chat de proximidad. Quedan por detallar las regiones de los servidores, el emparejamiento público y la entrada con el vuelo ya en marcha.'
      ]},
      { id: 'plataformas', kicker: 'SOLO Y PLATAFORMAS', heading: '¿Hay modo solo, pantalla dividida o crossplay?', paragraphs: [
        'El modo solo sí está confirmado. Su implementación sigue abierta: alternar puestos, recibir ayuda automática u otra solución son posibilidades, no hechos. La respuesta a “¿se puede jugar sin amigos?” es sí; la respuesta a “¿cómo se cubre toda la cabina?” todavía es desconocida.',
        'Windows por Steam es la única plataforma confirmada. Sin versiones anunciadas para PlayStation, Xbox o Switch, no hay base para afirmar crossplay. Steam tampoco marca Remote Play Together ni cooperativo local. La [[/es/dear-passengers-fecha-de-lanzamiento/|guía de lanzamiento]] sigue posibles cambios de plataforma.'
      ]},
    ],
    localContext: [
      'Si sois cinco, no contéis con poder entrar todos en la misma sala de lanzamiento. FLEXUS todavía no garantiza más de cuatro plazas.',
      'Para jugar en pareja no hace falta completar una sala con desconocidos. El estudio ha tenido en cuenta a los grupos de dos personas.',
      'Antes de comprar para varias personas, comprobad las plataformas disponibles y si cada una necesita su propia copia. Steam solo indica Windows por ahora.'
    ],
    faqs: [
      { question: '¿Cuántos jugadores admite Dear Passengers?', answer: 'Puedes jugar en solitario o en cooperativo online con un máximo actual de cuatro personas por sala.' },
      { question: '¿Dear Passengers es para cuatro jugadores?', answer: 'Sí. Cuatro es el máximo actual y también se puede jugar en pareja.' },
      { question: '¿Se puede jugar solo?', answer: 'Sí, Steam lista modo individual, pero no explica la adaptación de funciones.' },
      { question: '¿Tiene pantalla dividida?', answer: 'No se ha confirmado pantalla dividida ni cooperativo local.' },
      { question: '¿Tendrá crossplay?', answer: 'No ha sido anunciado; Windows es la única plataforma actual.' },
      { question: '¿Tiene matchmaking?', answer: 'FLEXUS confirma invitaciones y códigos de sala. No se ha detallado un sistema público de emparejamiento.' },
    ], related: ['dear-passengers-como-jugar', 'dear-passengers-roles', 'dear-passengers-fecha-de-lanzamiento', 'dear-passengers-demo'],
  },
  {
    slug: 'dear-passengers-fecha-de-lanzamiento', englishPath: '/dear-passengers-release-date/',
    keyword: 'Dear Passengers fecha de lanzamiento', title: 'Dear Passengers: fecha de lanzamiento en el primer trimestre de 2027',
    description: 'Steam sitúa el lanzamiento de Dear Passengers en el primer trimestre de 2027 para PC. Consulta qué se sabe del precio, la demo y el idioma español.',
    eyebrow: 'LANZAMIENTO · INFORMACIÓN ACTUALIZADA', h1: '¿Cuál es la fecha de lanzamiento de Dear Passengers?',
    intro: 'Steam ha cambiado la previsión de 2026 al primer trimestre de 2027. Si esperabas jugar a finales de año, la nueva ventana abarca de enero a marzo de 2027. FLEXUS aún no ha fijado un día.',
    answer: 'Dear Passengers está previsto para el primer trimestre de 2027 en Windows a través de Steam. A 27 de diciembre de 2026, la tienda permite añadirlo a la lista de deseados. No muestra precio, reserva, demo pública ni inscripción a pruebas abiertas.',
    note: 'El 27 de diciembre es la fecha de nuestra comprobación. Steam no indica cuándo se cambió la previsión ni el motivo del retraso.',
    heroImage: '/images/hero-bg.webp', heroAlt: 'Avión de Dear Passengers para la guía en español de fecha de lanzamiento',
    confirmed: ['Primer trimestre de 2027', 'Windows PC', 'Distribución mediante Steam', 'FLEXUS como desarrollador y editor'], unknown: ['Mes y día exactos', 'Precio regional', 'Consolas, Mac y Linux', 'Reserva o acceso anticipado'],
    sections: [
      { id: 'ventana', kicker: 'VENTANA OFICIAL', heading: '¿Qué significa el primer trimestre de 2027?', paragraphs: [
        'La ficha de FLEXUS sitúa el estreno entre enero y marzo de 2027. La indicación «Q1» en inglés corresponde al primer trimestre. Aún no hay mes, día ni hora de desbloqueo confirmados.',
        'El 31 de diciembre que figuraba en algunas bases de datos nunca se anunció como fecha oficial. Tampoco hay motivos para usar el 31 de marzo como día de estreno solo porque cierre el trimestre.'
      ]},
      { id: 'precio', kicker: 'PRECIO Y PLATAFORMAS', heading: '¿Cuánto costará Dear Passengers y saldrá en consolas?', paragraphs: [
        'El precio no se ha publicado en euros, pesos ni otra moneda. Tampoco se ha confirmado que sea gratuito. La guía [[/es/precio-de-dear-passengers/|precio de Dear Passengers]] controla la cifra, regiones, ediciones y descuentos sin convertir una etiqueta popular en modelo comercial.',
        'Windows PC es la única plataforma listada. PlayStation 5, Xbox Series, Nintendo Switch, Game Pass, Mac, Linux y Epic Games Store no han sido anunciados. Lo mismo ocurre con crossplay y progresión compartida.'
      ]},
      { id: 'idioma', kicker: 'IDIOMA ESPAÑOL', heading: '¿Dear Passengers estará disponible en español?', paragraphs: [
        'La tienda puede verse en español, pero la tabla del producto marca Español de España como no disponible para interfaz, voces y subtítulos. Los idiomas de interfaz confirmados son inglés, árabe, chino simplificado, turco, ucraniano y japonés.',
        'Esta guía explica el juego en español; no afirma que el juego esté localizado. Si Steam cambia la tabla, la [[/es/dear-passengers-noticias/|página de noticias]] registrará la fecha y el alcance exacto del idioma añadido.'
      ]},
    ],
    localContext: [
      'Si quieres recibir un aviso, añade Dear Passengers a tu lista de deseados desde la ficha de FLEXUS en Steam.',
      'El precio debe expresarse en la moneda que muestre la tienda de cada región. Convertir dólares antes del lanzamiento ignoraría precios regionales, impuestos y cambios de divisa.',
      'Las pruebas cerradas previstas por FLEXUS tienen un calendario independiente. La ventana de lanzamiento no fija una fecha de demo ni garantiza acceso anticipado.'
    ],
    faqs: [
      { question: '¿Cuándo sale Dear Passengers?', answer: 'En el primer trimestre de 2027 para Windows PC. FLEXUS aún no ha anunciado mes ni día.' },
      { question: '¿Sale el 31 de diciembre?', answer: 'No. La previsión de Steam ya se sitúa entre enero y marzo de 2027.' },
      { question: '¿Cuánto costará?', answer: 'El precio y el modelo comercial todavía no se han publicado.' },
      { question: '¿Saldrá para PS5 o Xbox?', answer: 'No se ha anunciado ninguna versión de consola.' },
      { question: '¿Estará en español?', answer: 'Steam marca actualmente el español como no disponible en el producto.' },
      { question: '¿Tendrá acceso anticipado?', answer: 'No se han anunciado acceso anticipado ni reservas.' },
    ], related: ['dear-passengers-noticias', 'dear-passengers-demo', 'dear-passengers-requisitos', 'dear-passengers-desarrollador-flexus'],
  },
  {
    slug: 'dear-passengers-demo', englishPath: '/dear-passengers-demo/',
    modifiedDate: '2026-12-27', verifiedDate: '27 de diciembre de 2026',
    keyword: 'Dear Passengers demo', title: 'Demo de Dear Passengers: pruebas cerradas y acceso en Steam',
    description: 'La demo de Dear Passengers aún no está abierta al público. FLEXUS prevé pruebas cerradas y anunciará los detalles de acceso en Discord.',
    eyebrow: 'DEMO Y PRUEBAS · 27 DE DICIEMBRE DE 2026', h1: '¿Existe una demo de Dear Passengers para descargar?',
    intro: 'Steam todavía no ofrece una demo pública ni registro abierto para probar Dear Passengers. FLEXUS quiere organizar pruebas cerradas antes del estreno y recomienda seguir su Discord para conocer los detalles.',
    answer: 'A 27 de diciembre de 2026 solo se puede añadir el juego a la lista de deseados. Las pruebas cerradas que FLEXUS mencionó el 2 de octubre no tienen convocatoria pública en Steam. El primer trimestre de 2027 corresponde al juego completo.',
    note: '“Planeada” no significa “publicada”. La demo solo se marcará como disponible cuando Steam o un canal oficial de FLEXUS ofrezca un acceso funcional y verificable.',
    heroImage: '/images/hero-bg.webp', heroAlt: 'Cabina oficial utilizada en la guía en español sobre la demo de Dear Passengers',
    confirmed: ['Participación de FLEXUS en Gamescom 2026', 'Planes de pruebas cerradas de FLEXUS', 'Juego completo previsto para el primer trimestre de 2027'], unknown: ['Si se ha mostrado una build de Dear Passengers en la feria', 'Acceso hands-on público', 'Fecha y contenido de la demo', 'Demo de Steam o Steam Playtest'],
    sections: [
      { id: 'estado', kicker: 'ESTADO ACTUAL', heading: '¿Ya se puede jugar a la demo de Dear Passengers?', paragraphs: [
        'No. La página oficial ofrece una lista de deseados, pero no muestra “Descargar demo” ni inscripción a Steam Playtest. Un resultado que incluya “demo”, “beta” o “descargar” en el título no es acceso legítimo si no existe un enlace desde FLEXUS o Steam.',
        'La comunidad pregunta por beta y demo, y varios usuarios quieren probarla con amigos. Esas preguntas demuestran interés, no disponibilidad. Tampoco son invitaciones oficiales ni distribución de claves.'
      ]},
      { id: 'gamescom', kicker: 'PLAN DE FLEXUS', heading: '¿Qué dijo FLEXUS sobre la demo de Gamescom?', paragraphs: [
        'En una entrevista de julio, el cofundador de FLEXUS habló de preparar una versión para Gamescom y una demo pública posterior. La feria terminó el 30 de agosto. La participación del estudio no demuestra que los visitantes pudieran probar Dear Passengers.',
        'Si aparece una confirmación específica del juego, registraremos build, fecha y tipo de acceso. Una versión de feria y una demo doméstica pueden diferir en misiones, estabilidad, controles y límite de jugadores. Hasta entonces no se atribuye a Dear Passengers ningún hands-on público ni contenido observado en Gamescom.'
      ]},
      { id: 'seguridad', kicker: 'ACCESO SEGURO', heading: '¿Cómo reconocer una descarga legítima?', paragraphs: [
        'El camino seguro es la ficha oficial de Steam o un anuncio de FLEXUS que enlace a ella. Formularios externos solo deben considerarse cuando un canal oficial los identifique. Ejecutables, APK, torrents, “online fix” y claves de terceros no son una demo confirmada.',
        'Dear Passengers solo está anunciado para Windows; un APK de Android no coincide con la plataforma oficial. Incluso un archivo para PC puede ser falso. La [[/es/dear-passengers-descargar/|guía de descarga segura]] explica cómo comprobar dominio y procedencia sin alojar archivos.'
      ]},
    ],
    localContext: [
      'En español se mezclan “demo”, “beta”, “prueba” y “acceso anticipado”, pero no son equivalentes. Conservamos “demo”, la consulta observada, y separamos cada fase.',
      '“Descargar demo” tiene una intención práctica y un riesgo elevado de páginas engañosas. La primera respuesta indica disponibilidad antes de explicar planes.',
      'Steam usa “demo” y “demostración” según el contexto regional. Ninguna forma implica que el producto esté localizado al español.'
    ],
    faqs: [
      { question: '¿Dear Passengers tiene demo?', answer: 'Aún no hay demo pública. FLEXUS había comunicado ese objetivo, pero Steam no ofrece demo ni Playtest.' },
      { question: '¿Cuándo sale la demo?', answer: 'No se ha anunciado una fecha.' },
      { question: '¿Dónde se puede descargar?', answer: 'En ningún sitio por ahora; revisa Steam y los canales oficiales de FLEXUS.' },
      { question: '¿Existe una beta?', answer: 'FLEXUS prevé pruebas cerradas. Steam aún no ofrece inscripción pública.' },
      { question: '¿Se pudo probar Dear Passengers en Gamescom?', answer: 'La participación de FLEXUS está documentada, pero no hemos podido confirmar que los asistentes tuvieran acceso al juego.' },
      { question: '¿Se conservará el progreso?', answer: 'No se ha anunciado transferencia de progreso.' },
    ], related: ['dear-passengers-descargar', 'dear-passengers-fecha-de-lanzamiento', 'dear-passengers-noticias', 'dear-passengers-como-jugar'],
  },
  {
    slug: 'dear-passengers-descargar', englishPath: '/dear-passengers-download/',
    modifiedDate: '2026-12-27', verifiedDate: '27 de diciembre de 2026',
    keyword: 'Dear Passengers descargar', title: 'Dear Passengers Descargar: Steam, Demo y Alerta de APK Falso',
    description: 'Dear Passengers descargar de forma segura: estado en Steam, ausencia de versión pública, APK, torrent, crack, tamaño y páginas falsas.',
    eyebrow: 'DESCARGA SEGURA · SIN BOTONES FALSOS', h1: 'Dear Passengers: ¿dónde descargarlo de forma segura?',
    intro: 'La consulta “Dear Passengers descargar” ya existe, pero el juego no se ha lanzado. No hay versión completa, demo pública, APK, crack ni torrent oficial. Esta página responde sin usar un botón falso, una cuenta atrás o un instalador que imite a Steam.',
    answer: 'Dear Passengers aún no se puede descargar. Steam sitúa el estreno para Windows en el primer trimestre de 2027 y solo permite añadirlo a la lista de deseados. FLEXUS no ofrece una demo pública ni una versión APK.',
    note: 'No alojamos ejecutables ni presentamos un botón de descarga para un producto no disponible. El estado se comprueba directamente en Steam antes de actualizar esta página.',
    heroImage: '/images/dear-passengers-download-safety.webp', heroAlt: 'Ilustración editorial de seguridad para descargar Dear Passengers',
    confirmed: ['Ficha oficial activa en Steam', 'Lanzamiento previsto para el primer trimestre de 2027', 'Windows como plataforma confirmada'], unknown: ['Fecha de descarga', 'Tamaño final', 'Precio y protección técnica', 'Precarga y regiones'],
    sections: [
      { id: 'ahora', kicker: 'DISPONIBILIDAD', heading: '¿Se puede descargar Dear Passengers ahora?', paragraphs: [
        'No. Steam informa que el juego todavía no está disponible y ofrece únicamente añadirlo a la lista de deseados. Sin botón de compra, instalación o demostración, no existe un archivo oficial. Un artículo titulado “cómo descargar” no cambia el estado de la tienda.',
        'El lanzamiento está previsto para Windows PC. No se ha anunciado aplicación para Android o iOS; por eso “Dear Passengers APK” no coincide con las plataformas confirmadas. Copiar el logotipo o las capturas no convierte una web en oficial.'
      ]},
      { id: 'riesgos', kicker: 'ARCHIVOS FALSOS', heading: '¿Son oficiales los APK, torrents o cracks?', paragraphs: [
        'No. FLEXUS no ha publicado APK, torrent, crack, repack, “online fix” ni versión completa gratuita. Un archivo que pida desactivar el antivirus, instalar una extensión o iniciar sesión con Steam puede buscar malware o robar la cuenta.',
        'Los 4 GB de la tabla mínima tampoco son el tamaño confirmado de la descarga. Ese dato es espacio disponible solicitado por la configuración actual. Compresión, actualizaciones y archivos de lanzamiento pueden cambiar el paquete final.'
      ]},
      { id: 'lanzamiento', kicker: 'CUANDO SE PUBLIQUE', heading: '¿Cómo descargar Dear Passengers cuando salga?', paragraphs: [
        'Cuando el juego se publique, la ficha oficial deberá mostrar precio o condición de acceso y el cliente de Steam instalará los archivos. Comprueba el App ID 4534960, FLEXUS como desarrollador y editor y el dominio steampowered.com.',
        'Si llega antes una demo, debe aparecer en la tienda o en un anuncio oficial verificable. La [[/es/dear-passengers-demo/|página de la demo]] sigue esa diferencia. Añadir a la lista de deseados es la única acción correcta hoy; no descarga ni cobra nada.'
      ]},
      { id: 'online-sin-descargar', kicker: 'JUGAR EN EL NAVEGADOR', heading: '¿Se puede jugar a Dear Passengers online sin descargar?', paragraphs: [
        'No existe una versión web oficial de Dear Passengers ni una opción para jugar online sin descargar. “Cooperativo en línea” significa que el juego instalado conectará a la tripulación por internet; no significa que la versión de FLEXUS funcione en el navegador.',
        'Algunos resultados usan un nombre parecido en singular o muestran un botón “jugar ahora”. Comprueba el título plural Dear Passengers, FLEXUS como desarrollador y editor y el App ID 4534960. Otro estudio, dominio o identificador corresponde a un producto diferente. Si quieres jugar ya, la [[/es/juegos-parecidos-a-dear-passengers/|comparativa de juegos parecidos]] reúne alternativas disponibles y etiqueta Dear Passengers como no publicado.'
      ]},
    ],
    localContext: [
      '“Descargar” es la forma general en España y América Latina. También aparecen “download PC”, “APK”, “torrent” y “gratis”; se reúnen en una página de seguridad para evitar canibalización.',
      '“Gratis” no puede deducirse de una etiqueta popular o de la ausencia de precio. El modelo comercial sigue sin anunciarse.',
      'La imagen de esta página es una ilustración editorial de seguridad, no una captura de una pantalla de descarga del juego.'
    ],
    faqs: [
      { question: '¿Dónde descargar Dear Passengers?', answer: 'Todavía no se puede; solo existe la lista de deseados de Steam.' },
      { question: '¿Tiene APK?', answer: 'No. Android no está anunciado y no existe APK oficial.' },
      { question: '¿Existe torrent o crack?', answer: 'No existe versión oficial de ese tipo; el juego aún no se ha lanzado.' },
      { question: '¿Será gratis?', answer: 'El precio y el modelo comercial no se han anunciado.' },
      { question: '¿Cuánto ocupa?', answer: 'El tamaño final es desconocido; 4 GB es el espacio mínimo listado.' },
      { question: '¿Se puede descargar la demo?', answer: 'No ahora. Hay una demo pública planeada, pero sin acceso ni fecha.' },
      { question: '¿Se puede jugar online sin descargar?', answer: 'No. No existe versión web oficial; el cooperativo online requerirá una versión oficial instalada cuando esté disponible.' },
    ], related: ['dear-passengers-demo', 'dear-passengers-requisitos', 'dear-passengers-fecha-de-lanzamiento', 'dear-passengers-noticias'],
  },
  {
    slug: 'dear-passengers-requisitos', englishPath: '/dear-passengers-system-requirements/',
    keyword: 'Dear Passengers requisitos', title: 'Requisitos de Dear Passengers: Configuración Mínima para PC',
    description: 'Requisitos de Dear Passengers para PC: Windows 10, i5 a 2,5 GHz, 8 GB RAM, GTX 1060 o RX 6600 XT, DirectX 12 y 4 GB.',
    eyebrow: 'REQUISITOS DE PC · DATOS OFICIALES', h1: '¿Cuáles son los requisitos de Dear Passengers para PC?',
    intro: '“Dear Passengers requisitos” suma 64 impresiones verificadas y “requisitos mínimos” otras nueve en Search Console. Steam ya publica una configuración mínima, pero no requisitos recomendados, resolución, tasa de fotogramas o pruebas en portátil.',
    answer: 'Los requisitos mínimos de Dear Passengers son Windows 10 de 64 bits, Intel Core i5 a 2,5 GHz o equivalente, 8 GB de RAM, NVIDIA GeForce GTX 1060 o AMD Radeon RX 6600 XT, DirectX 12 y 4 GB de espacio disponible. FLEXUS aún no ha publicado requisitos recomendados.',
    note: 'La tabla conserva los valores de Steam. “Mínimo” no garantiza una calidad concreta y 4 GB de almacenamiento no equivale necesariamente al tamaño final de la descarga.',
    heroImage: '/images/hero-bg.webp', heroAlt: 'Imagen oficial para explicar los requisitos de Dear Passengers en PC',
    confirmed: ['Windows 10 de 64 bits', 'Core i5 a 2,5 GHz o equivalente', '8 GB de RAM', 'GTX 1060 o RX 6600 XT', 'DirectX 12 y 4 GB libres'], unknown: ['Configuración recomendada', 'Objetivo de resolución y FPS', 'Steam Deck', 'Portátiles y gráficos integrados'],
    sections: [
      { id: 'tabla', kicker: 'CONFIGURACIÓN MÍNIMA', heading: 'Tabla oficial de requisitos de Dear Passengers', paragraphs: [
        'Steam lista Windows 10 de 64 bits; procesador Intel Core i5 a 2,5 GHz o equivalente; 8 GB de memoria; GeForce GTX 1060 o Radeon RX 6600 XT; DirectX 12; y 4 GB de espacio. No identifica la generación del i5 ni el ajuste gráfico previsto.',
        'La pareja GTX 1060 y RX 6600 XT cubre rendimientos distintos según el juego. No corregimos ni reinterpretamos la ficha: Dear Passengers sigue en desarrollo y FLEXUS puede actualizarla. Son requisitos publicados, no un benchmark independiente.'
      ]},
      { id: 'rendimiento', kicker: 'LO QUE FALTA', heading: '¿Qué FPS y calidad ofrecen estos requisitos?', paragraphs: [
        'Steam no informa resolución, preajuste, tasa de fotogramas, VRAM, necesidad de SSD o velocidad de conexión. Por eso no se puede prometer 1080p a 60 FPS con una GTX 1060 ni llamar recomendada a la RX 6600 XT.',
        'Portátiles, GPU integradas y procesadores por debajo de 2,5 GHz necesitan una prueba real. Cuando haya demo, una medición útil deberá registrar versión, controlador, escena, resolución y ajustes, no solo el nombre del componente.'
      ]},
      { id: 'compatibilidad', kicker: 'SISTEMAS', heading: '¿Funciona en Mac, Linux o Steam Deck?', paragraphs: [
        'Windows es el único sistema confirmado. No se han anunciado versiones para macOS o Linux y no debe presumirse compatibilidad mediante Proton antes de que exista una build pública. Steam Deck tampoco tiene clasificación oficial.',
        'FLEXUS prevé compatibilidad con mando y ha confirmado que se podrán reasignar las teclas. Aún no ha publicado una lista completa de modelos compatibles. Consulta la [[/es/dear-passengers-como-jugar/|guía de jugabilidad]] para ver cómo se reparten las tareas.'
      ]},
    ],
    localContext: [
      '“Requisitos”, “requisitos mínimos”, “especificaciones” y “corre en mi PC” pertenecen al mismo recorrido. La URL usa “requisitos”, la palabra con demanda observada y la etiqueta habitual de Steam.',
      'Usamos coma decimal en “2,5 GHz” y mantenemos nombres técnicos de GPU, RAM y DirectX sin traducir.',
      'No añadimos configuración recomendada, motor o rendimiento a partir de páginas que no enlazan una fuente primaria.'
    ],
    faqs: [
      { question: '¿Cuáles son los requisitos mínimos?', answer: 'Windows 10 64 bits, i5 2,5 GHz, 8 GB RAM, GTX 1060 o RX 6600 XT, DirectX 12 y 4 GB.' },
      { question: '¿Cuáles son los recomendados?', answer: 'Todavía no se han publicado.' },
      { question: '¿Funciona en portátil?', answer: 'No hay prueba oficial; depende del hardware, la energía y la refrigeración.' },
      { question: '¿Funciona en Steam Deck?', answer: 'La compatibilidad no ha sido evaluada oficialmente.' },
      { question: '¿Necesita SSD?', answer: 'Steam no exige SSD en la configuración actual.' },
      { question: '¿Solo ocupa 4 GB?', answer: 'Steam pide 4 GB libres; eso no confirma el tamaño final.' },
    ], related: ['dear-passengers-descargar', 'dear-passengers-como-jugar', 'dear-passengers-fecha-de-lanzamiento', 'dear-passengers-demo'],
  },
  {
    modifiedDate: '2026-12-31', verifiedDate: '31 de diciembre de 2026', slug: 'dear-passengers-trailer', englishPath: '/dear-passengers-trailer/',
    keyword: 'Dear Passengers tráiler', title: 'Tráiler de Dear Passengers: Escenas Confirmadas y Contexto',
    description: 'Tráiler de Dear Passengers: qué muestran los vídeos oficiales de FLEXUS sobre pilotaje, cabina, física, carga y pasajeros, sin inventar mecánicas.',
    eyebrow: 'VÍDEOS OFICIALES · LECTURA DE ESCENAS', h1: '¿Qué muestra el tráiler oficial de Dear Passengers?',
    intro: 'Los vídeos de Dear Passengers enseñan el tono y situaciones del juego, pero un montaje breve no es un manual. Esta página identifica qué aparece en pantalla y lo contrasta con Steam para no transformar una broma visual en una mecánica, misión o promesa de lanzamiento.',
    answer: 'El tráiler oficial muestra perspectiva en primera persona, puesto de pilotaje, servicio de cabina, pasajeros y carga afectados por la física, mal tiempo y emergencias cómicas. Confirma la dirección visual y escenas observables; no confirma campaña, clases, jefes, número de jugadores, duración ni que cada incidente aparezca igual en una partida.',
    note: 'Clasificamos cada afirmación como descripción oficial u observación de una escena. La edición de un tráiler no demuestra frecuencia, reglas, control del jugador o contenido final.',
    heroImage: '/images/hero-bg.webp', heroAlt: 'Escena oficial para analizar el tráiler de Dear Passengers en español',
    confirmed: ['Perspectiva en primera persona', 'Puesto de pilotaje y cabina', 'Personas y objetos sometidos a física', 'Clima y situaciones de emergencia'], unknown: ['Frecuencia de los incidentes', 'Control exacto en cada escena', 'Campaña y recompensas concretas', 'Contenido de la versión final'],
    sections: [
      { id: 'oficial', kicker: 'TRÁILER OFICIAL', heading: '¿Dónde ver los vídeos reales de Dear Passengers?', paragraphs: [
        'La ficha de Steam y los canales enlazados por FLEXUS son las referencias principales. El tráiler de anuncio presenta el concepto cooperativo de la peor aerolínea; un teaser posterior usa el lenguaje “Another Friendslop Game” para situar el tono social y caótico.',
        'Canales de medios pueden volver a publicar el vídeo de Dear Passengers. Para atribuir una versión, comprobamos título, fecha, descripción y vínculo con FLEXUS. Un montaje de fans o una miniatura generada no se etiqueta como gameplay oficial.'
      ]},
      { id: 'escenas', kicker: 'QUÉ SE VE', heading: 'Pilotaje, servicio, carga y emergencias', paragraphs: [
        'Las escenas incluyen manos en primera persona, instrumentos de vuelo, servicio a pasajeros, equipaje suelto, turbulencia y amenazas exageradas. Steam respalda la idea de pilotar, trabajar en cabina y elegir pasajeros y carga. La coincidencia permite describir esas funciones generales.',
        'Una bandada, un cocodrilo o un arma vistos en un corte de Dear Passengers son observaciones visuales. No sabemos si son eventos aleatorios, misiones fijas, contenido opcional o elementos de una secuencia preparada. Por eso no publicamos una lista de “todos los enemigos”.'
      ]},
      { id: 'limites', kicker: 'LO QUE NO PRUEBA', heading: '¿El tráiler confirma jugadores, fecha o sistemas?', paragraphs: [
        'El tráiler por sí solo no permite deducir cuántas personas caben en una sala. FLEXUS confirmó un máximo actual de cuatro en octubre. Para saber [[/es/dear-passengers-fecha-de-lanzamiento/|cuándo sale Dear Passengers]], revisa la fecha de Steam. El estreno en PC está previsto para el primer trimestre de 2027.',
        'La [[/es/dear-passengers-caracteristicas-confirmadas/|lista de características confirmadas]] cruza vídeo y ficha. Cuando el material solo permite una inferencia, se presenta como tal y no como especificación.'
      ]},
    ],
    localContext: [
      'Si te han enviado un vídeo con un botón para jugar, comprueba el nombre del estudio. La [[https://store.steampowered.com/app/5734740/?l=spanish|demo de ALL PASSENGERS BUCKLE UP]] es de Bonkworks. El tráiler de FLEXUS corresponde al juego 4534960 de Steam.',
      '“Gameplay” suele sugerir una sesión jugada. Un montaje cinematográfico o promocional no se presenta como partida completa si FLEXUS no lo identifica así.',
      'No doblamos ni alteramos el vídeo oficial. El texto explica escenas para lectores hispanohablantes sin atribuir al juego una localización que Steam no ofrece.'
    ],
    faqs: [
      { question: '¿Hay un tráiler oficial?', answer: 'Sí. FLEXUS ha publicado un tráiler de anuncio y material promocional enlazado desde sus canales.' },
      { question: '¿El tráiler es gameplay real?', answer: 'Muestra escenas del juego, pero su montaje no equivale a una sesión continua documentada.' },
      { question: '¿Confirma cuatro jugadores?', answer: 'La cifra procede de FLEXUS, no de contar personajes en el vídeo. El máximo actual es de cuatro.' },
      { question: '¿Confirma todos los eventos?', answer: 'Confirma que ciertas escenas fueron mostradas, no su frecuencia o forma final.' },
      { question: '¿Está doblado al español?', answer: 'Steam no confirma voces, interfaz ni subtítulos en español.' },
      { question: '¿Dónde comprobar el vídeo?', answer: 'En Steam y en los canales oficiales vinculados por FLEXUS.' },
    ], related: ['dear-passengers-como-jugar', 'dear-passengers-caracteristicas-confirmadas', 'dear-passengers-roles', 'dear-passengers-noticias'],
  },
  {
    slug: 'dear-passengers-noticias', englishPath: '/dear-passengers-news/',
    modifiedDate: '2026-12-31', verifiedDate: '31 de diciembre de 2026',
    keyword: 'Dear Passengers noticias', title: 'Noticias de Dear Passengers: Anuncios de FLEXUS Verificados',
    description: 'La fecha prevista de Dear Passengers pasa al primer trimestre de 2027. Repasamos los anuncios de FLEXUS sobre pruebas cerradas y salas de cuatro jugadores.',
    eyebrow: 'NOTICIAS · VERIFICADO EL 31 DE DICIEMBRE DE 2026', h1: '¿Cuáles son las últimas noticias de Dear Passengers?',
    intro: 'La ficha oficial de Steam ha cambiado la ventana de lanzamiento de 2026 al primer trimestre de 2027. Volvimos a comprobarlo el 31 de diciembre. Aún no hay día concreto, precio ni demo pública.',
    answer: 'El cambio de fecha aparece en la tienda. La última publicación de FLEXUS en las noticias de Steam sigue siendo el saludo de Halloween del 30 de octubre. El 2 de octubre, el equipo detalló el cooperativo y los planes de pruebas cerradas.',
    note: 'Los números de listas de deseados se atribuyen a FLEXUS y no son ventas, descargas ni jugadores activos. Los planes de demo pueden cambiar hasta que exista acceso público.',
    heroImage: '/images/dear-passengers-1-5-million-wishlists.webp', heroAlt: 'Imagen oficial del hito histórico de 1,5 millones de deseados usada como contexto en las noticias de Dear Passengers',
    confirmed: ['Más de tres millones de listas de deseados según FLEXUS', 'Segundo puesto en Steam Top Wishlists el 27/12/2026', 'FLEXUS incluida como participante B2B en el balance oficial de Gamescom del 31/08', 'Primer trimestre de 2027'], unknown: ['Total vivo auditable por Steam', 'Si se mostró una build de Dear Passengers en Gamescom', 'Si hubo acceso hands-on público en la feria', 'Fecha y acceso de la demo pública', 'Fecha exacta y precio'],
    sections: [
      { id: 'fecha-2027', kicker: 'STEAM · 27 DIC 2026', heading: 'La fecha prevista pasa al primer trimestre de 2027', paragraphs: [
        'Al revisar la [[/es/dear-passengers-fecha-de-lanzamiento/|fecha de lanzamiento]], comprobamos que Steam ahora indica de enero a marzo de 2027 para Windows. La fecha de esta revisión no indica cuándo se editó la tienda.',
        'En octubre FLEXUS explicó que podrán jugar hasta cuatro personas, con invitaciones y códigos de sala. El estudio recomienda seguir su Discord para conocer los detalles de las pruebas cerradas. La publicación posterior de Halloween no abrió el acceso al juego.'
      ]},
      { id: 'steam-wishlists', kicker: 'LISTAS DE DESEADOS', heading: 'Más de tres millones de listas de deseados en Steam', paragraphs: [
        `En el [[${officialUrls.kyivWishlists}|anuncio de Games Gathering Kyiv]], FLEXUS comunicó que Dear Passengers ya figuraba en más de tres millones de listas de deseados en Steam.`,
        `El 27 de diciembre de 2026 el juego ocupaba el segundo puesto de [[${officialUrls.steamTopWishlists}|Steam Top Wishlists]] sin filtros de preferencias, entre Deadlock y Light No Fire. La posición puede cambiar. La cifra refleja interés y no permite calcular ventas ni jugadores activos.`
      ]},
      { id: 'flexus-top-three', kicker: 'FLEXUS · 2026-09-05 UTC', heading: "FLEXUS anuncia el Top 3 de listas de deseados", paragraphs: ["El 5 de septiembre de 2026 UTC, ya 6 de septiembre en Pekín, FLEXUS anunció que Dear Passengers había entrado en el Top 3 de listas de deseados de Steam. Verificamos la publicación original el 18 de septiembre. Es una declaración fechada de la desarrolladora, no la clasificación en directo de hoy. No anuncia una nueva cifra de deseados, precio, fecha de demo ni día de lanzamiento.", "[[https://x.com/Flexus_Games/status/2096355416355533302|Publicación original de FLEXUS]]"] },
      { id: 'cronologia', kicker: 'CRONOLOGÍA', heading: '¿Qué anuncios oficiales se han publicado?', paragraphs: [
        'FLEXUS comunicó 700.000 incorporaciones a listas de deseados en 36 horas y un millón en dos días. La cifra pasó a 1,5 millones el 19 de julio y a dos millones el día 31. El anuncio de Games Gathering Kyiv elevó después esa cifra a más de tres millones.',
        'El 2 de septiembre, una captura de la lista pública Steam Top Wishlists sin filtros de preferencias mostraba Dear Passengers en el puesto 4. Es una posición fechada y variable, no una clasificación de ventas. La publicación del 31 de julio seguía siendo ese día la noticia más reciente del juego en su feed de Steam.'
      ]},
      { id: 'demo', kicker: 'DEMO Y EVENTOS', heading: '¿Qué se sabe de Gamescom y la demo?', paragraphs: [
        'Antes de Gamescom, un cofundador de FLEXUS dijo que el equipo preparaba una build para la feria y que pretendía publicar una demo más adelante. Gamescom terminó el 30 de agosto y el balance oficial del organizador publicado el 31 de agosto incluyó a FLEXUS como participante B2B. Ninguna fuente específica de Dear Passengers revisada el 2 de septiembre confirma que la build se mostrara ni que hubiera acceso hands-on público.',
        'Steam continúa sin botón de demo o Playtest. La [[/es/dear-passengers-demo/|página de la demo]] solo cambiará a “disponible” si una fuente oficial conduce a un acceso funcional. La presencia del estudio en una feria no equivale a una demo doméstica ni a una estación pública del juego.'
      ]},
      { id: 'rumores', kicker: 'RUMOR Y CONTEXTO', heading: '¿Cómo tratamos rumores, polémicas y cifras?', paragraphs: [
        'Las discusiones comunitarias pueden revelar preguntas sobre número de jugadores, IA, contenido del tráiler o modelo gratuito. Son evidencia de interés o controversia, no prueba de una función. Una respuesta identificada como desarrollador se cita con su contexto y no se extiende más allá de lo dicho.',
        'Cada entrada futura de Dear Passengers distinguirá fecha del evento y fecha de publicación. Si una fuente corrige un dato, conservaremos la atribución y actualizaremos las páginas afectadas, evitando titulares que presenten una corrección como un anuncio nuevo.'
      ]},
    ],
    localContext: [
      '“Noticias”, “novedades”, “últimas noticias” y “actualización” comparten intención. El hub reúne cambios verificables y enlaza guías estables para no crear una URL por cada frase promocional.',
      'Una cifra de wishlist se expresa como “listas de deseados” y siempre se atribuye a FLEXUS. No la traducimos como jugadores o ventas.',
      'Las fechas de Dear Passengers se escriben con el mes en palabras para que se entiendan igual en España y Latinoamérica.'
    ],
    faqs: [
      { question: '¿Cuál es la última noticia?', answer: 'Steam sitúa el estreno en el primer trimestre de 2027. La última entrada del canal de noticias de Steam es el saludo de Halloween del 30 de octubre.' },
      { question: '¿Ya hay fecha exacta?', answer: 'No. Steam indica el primer trimestre de 2027, sin mes ni día.' },
      { question: '¿La demo ya salió?', answer: 'No. Hay un plan, pero no existe acceso público.' },
      { question: '¿En cuántas listas de deseados figura Dear Passengers?', answer: 'FLEXUS comunicó que ya superaba los tres millones de listas. El 27 de diciembre de 2026 ocupaba el segundo puesto en Steam Top Wishlists.' },
      { question: '¿Se conoce el precio?', answer: 'No se ha anunciado.' },
      { question: '¿Dónde publica FLEXUS?', answer: 'En Steam y en sus canales sociales y de vídeo vinculados.' },
    ], related: ['dear-passengers-fecha-de-lanzamiento', 'dear-passengers-demo', 'dear-passengers-trailer', 'dear-passengers-desarrollador-flexus'],
  },
  {
    slug: 'dear-passengers-caracteristicas-confirmadas', englishPath: '/dear-passengers-confirmed-features/',
    keyword: 'Dear Passengers características', title: 'Características Confirmadas de Dear Passengers: Hechos y Dudas',
    description: 'Características de Dear Passengers confirmadas por Steam y FLEXUS: cooperativo, modo individual, pilotaje, cabina, física, clima, carga e incógnitas.',
    eyebrow: 'CARACTERÍSTICAS · MATRIZ DE EVIDENCIA', h1: '¿Qué características de Dear Passengers están confirmadas?',
    intro: 'Esta lista separa lo que Steam describe, lo que un vídeo permite observar y lo que sigue siendo una inferencia. Dear Passengers aún no tiene versión pública, por lo que no fingimos haber probado controles, progresión, duración o equilibrio.',
    answer: 'Dear Passengers admite juego individual y cooperativo online de hasta cuatro personas. FLEXUS confirma pilotaje, trabajo de cabina, elección de pasajeros y carga, física, clima y progresión entre vuelos. El estudio prevé compatibilidad con mando, pero aún no detalla todos los controles.',
    note: '“Confirmado” exige una fuente primaria explícita. “Observado” describe una escena; “inferido” es una interpretación pendiente; “desconocido” evita llenar un hueco con un rumor.',
    heroImage: '/images/hero-bg.webp', heroAlt: 'Cabina de Dear Passengers para la lista de características confirmadas',
    confirmed: ['Un jugador y cooperativo online de hasta cuatro personas', 'Pilotaje y trabajo de cabina', 'Pasajeros, carga y física', 'Clima y riesgo por recompensa'], unknown: ['Salas de más de cuatro personas', 'Clases y recompensas', 'Crossplay y cooperativo local', 'Duración y contenido final'],
    sections: [
      { id: 'producto', kicker: 'FICHA DE PRODUCTO', heading: '¿Qué confirma directamente Steam?', paragraphs: [
        'Steam identifica acción, aventura e indie, además de un jugador y cooperativo online. La descripción habla de tripulación, aeronave defectuosa, carga arriesgada, pasajeros, servicio de cabina, pilotaje y condiciones meteorológicas. Estos elementos pueden tratarse como el concepto oficial.',
        'Steam sitúa el estreno de Windows en el primer trimestre de 2027 y publica los requisitos mínimos. FLEXUS ha anunciado planes para añadir logros, sin detallar la lista ni el precio del juego.'
      ]},
      { id: 'observado', kicker: 'VÍDEO Y OBSERVACIÓN', heading: '¿Qué añaden los tráileres oficiales?', paragraphs: [
        'Los vídeos muestran perspectiva en primera persona, puesto de pilotaje, pasillo, equipaje y pasajeros movidos por la física, servicio y emergencias exageradas. Es correcto decir que esas escenas existen en el material oficial.',
        'No es correcto concluir que toda escena sea una misión recurrente, un evento aleatorio o una acción controlable. La [[/es/dear-passengers-trailer/|guía del tráiler]] conserva ese límite.'
      ]},
      { id: 'faltantes', kicker: 'NO ANUNCIADO', heading: '¿Qué características siguen sin confirmarse?', paragraphs: [
        'El sistema de clases, la estructura de la campaña, las opciones de guardado y el emparejamiento público siguen sin detallarse. FLEXUS ha mencionado la personalización, pero no ha publicado el catálogo completo.',
        'La compatibilidad con mando forma parte de los planes de FLEXUS. Falta comprobar el rendimiento con distintos dispositivos y conocer el estado de Steam Deck, las opciones de accesibilidad y la lista definitiva de controles.'
      ]},
    ],
    localContext: [
      '“Características”, “mecánicas”, “qué se puede hacer” y “gameplay” se solapan, pero esta página funciona como matriz de estado; la guía de cómo jugar explica el flujo.',
      'La palabra “confirmado” no se usa como recurso publicitario. Cada elemento debe poder volver a Steam, FLEXUS o una escena identificada.',
      'La ausencia de español en el producto es una característica de disponibilidad actual, no una promesa de que nunca vaya a localizarse.'
    ],
    faqs: [
      { question: '¿Qué modos están confirmados?', answer: 'Un jugador y cooperativo online de hasta cuatro personas.' },
      { question: '¿Se puede pilotar?', answer: 'Sí, pilotar es parte de la propuesta oficial.' },
      { question: '¿Hay física?', answer: 'Sí, pasajeros, equipaje y objetos reaccionan a la física.' },
      { question: '¿Hay clases?', answer: 'No se ha anunciado un sistema de clases.' },
      { question: '¿Tiene crossplay?', answer: 'No está confirmado.' },
      { question: '¿Tiene campaña?', answer: 'La estructura de campaña e historia no se ha publicado.' },
    ], related: ['juego-dear-passengers', 'dear-passengers-como-jugar', 'dear-passengers-trailer', 'dear-passengers-roles'],
  },
  {
    slug: 'dear-passengers-roles', englishPath: '/dear-passengers-roles/',
    keyword: 'Dear Passengers roles', title: 'Roles en Dear Passengers: Piloto, Cabina y Tareas Confirmadas',
    description: 'Roles de Dear Passengers: pilotaje, servicio de cabina, pasajeros, carga y emergencias; diferencia entre tareas visibles y clases no anunciadas.',
    eyebrow: 'ROLES DE LA TRIPULACIÓN · SIN CLASES INVENTADAS', h1: '¿Qué roles existen en Dear Passengers?',
    intro: 'Dear Passengers presenta una tripulación con trabajo repartido entre el puesto de pilotaje y la cabina. “Rol” describe una responsabilidad práctica; no significa que exista una clase seleccionable, un personaje bloqueado o un árbol de habilidades.',
    answer: 'Las tareas confirmadas incluyen pilotar, atender la cabina, servir a pasajeros, vigilar carga y responder a problemas causados por clima y física. FLEXUS no ha anunciado clases fijas de piloto, auxiliar, ingeniero, seguridad o médico, ni reglas para cambiar de puesto durante una partida.',
    note: 'Usamos nombres funcionales para explicar las tareas, no como nombres oficiales de clases. Una herramienta vista en una escena no confirma una profesión permanente.',
    heroImage: '/images/hero-bg.webp', heroAlt: 'Tripulación de cabina para explicar los roles de Dear Passengers',
    confirmed: ['Pilotar la aeronave', 'Servicio y control de cabina', 'Gestión de pasajeros y carga', 'Respuesta coordinada a incidentes'], unknown: ['Clases fijas', 'Cambio de rol', 'Composición obligatoria', 'Habilidades o progresión por puesto'],
    sections: [
      { id: 'piloto', kicker: 'PUESTO DE PILOTAJE', heading: '¿Qué hace el piloto en Dear Passengers?', paragraphs: [
        'La descripción y los vídeos confirman que alguien pilota y reacciona a clima, turbulencia y problemas de la aeronave. Una maniobra afecta objetos y personas dentro de la cabina, de modo que pilotar forma parte de la coordinación del grupo.',
        'No se han publicado instrumentos interactivos, procedimientos, combustible, navegación o requisitos para ocupar el puesto en Dear Passengers. “Piloto” es una forma clara de nombrar la tarea, no una clase oficial.'
      ]},
      { id: 'cabina', kicker: 'CABINA', heading: '¿Qué hace la tripulación de cabina?', paragraphs: [
        'La cabina sirve comida y bebida, atiende pasajeros, protege equipaje y responde cuando la física convierte un incidente en varios. Steam relaciona pasajeros y cargas más arriesgados con un posible pago mayor.',
        'No sabemos si existe satisfacción, inventario, limpieza, curación o seguridad como sistemas separados. Los vídeos pueden mostrar acciones parecidas, pero su regla y control aún no están documentados.'
      ]},
      { id: 'cambio', kicker: 'REPARTO DEL EQUIPO', heading: '¿Se puede cambiar de rol durante el vuelo?', paragraphs: [
        'FLEXUS no ha explicado si cada persona elige un puesto antes de empezar, si cualquiera puede usar todos los elementos o si hay limitaciones. Tampoco sabemos cómo adapta el reparto el modo individual.',
        'FLEXUS admite grupos de hasta cuatro y considera viable jugar en pareja. La [[/es/dear-passengers-cuantos-jugadores/|guía de jugadores]] explica cómo organizar la sala.'
      ]},
    ],
    localContext: [
      '“Roles”, “funciones” y “clases” no son equivalentes. Usamos “roles” porque es una búsqueda comprensible, pero aclaramos que las clases formales no están confirmadas.',
      '“Tripulación de cabina” es neutral para España y Latinoamérica. “Azafata” o “aeromozo” varían por región y además asignarían una profesión concreta a personajes no definidos.',
      'El valor independiente de la página está en separar tareas demostradas de nombres creados por wikis o vídeos de reacción.'
    ],
    faqs: [
      { question: '¿Qué roles hay?', answer: 'Pilotaje, servicio de cabina, pasajeros, carga y respuesta a problemas.' },
      { question: '¿Existen clases?', answer: 'No se ha anunciado un sistema de clases fijas.' },
      { question: '¿Se puede cambiar de rol?', answer: 'FLEXUS todavía no lo ha explicado.' },
      { question: '¿Hay ingeniero?', answer: 'Puede haber tareas de mantenimiento, pero no una clase de ingeniero confirmada.' },
      { question: '¿Hace falta piloto?', answer: 'Pilotar es central, pero las reglas de composición no están publicadas.' },
      { question: '¿Hay chat de voz?', answer: 'FLEXUS ha mencionado el chat de proximidad, sin precisar el alcance ni los ajustes de voz.' },
    ], related: ['dear-passengers-como-jugar', 'dear-passengers-caracteristicas-confirmadas', 'dear-passengers-cuantos-jugadores', 'dear-passengers-trailer', 'juegos-parecidos-a-dear-passengers'],
  },
  {
    modifiedDate: '2026-12-31', verifiedDate: '31 de diciembre de 2026', slug: 'dear-passengers-desarrollador-flexus', englishPath: '/dear-passengers-developer-flexus/',
    keyword: 'Dear Passengers desarrollador', title: 'Quién Desarrolla Dear Passengers: Perfil Verificado de FLEXUS',
    description: 'Desarrollador de Dear Passengers: papel de FLEXUS, fuentes oficiales, demo, cifras de listas de deseados y datos aún desconocidos.',
    eyebrow: 'DESARROLLADOR Y EDITOR', h1: '¿Quién es el desarrollador de Dear Passengers?',
    intro: 'El desarrollador de Dear Passengers es FLEXUS, que también figura como editor en Steam. Este perfil reúne identidad vinculada al producto, declaraciones directas y anuncios con fecha. Una wiki o una web de fans no representa al estudio.',
    answer: 'FLEXUS desarrolla y publica Dear Passengers para Windows. Steam prevé su estreno en el primer trimestre de 2027. El estudio confirmó que usa Unity y planea pruebas cerradas antes del lanzamiento.',
    note: 'Steam verifica la relación entre empresa y producto. Los planes proceden de entrevista; las cifras de wishlist son declaraciones de FLEXUS, no auditorías de ventas o jugadores.',
    heroImage: '/images/hero-bg.webp', heroAlt: 'Imagen oficial para el perfil en español del desarrollador FLEXUS',
    confirmed: ['FLEXUS como desarrollador', 'FLEXUS como editor', 'Windows en el primer trimestre de 2027', 'Planes de pruebas cerradas'], unknown: ['Versión de Unity', 'Presupuesto y equipo final', 'Socios de consola', 'Fecha exacta y modelo comercial'],
    sections: [
      { id: 'identidad', kicker: 'IDENTIDAD OFICIAL', heading: '¿Qué empresa hace Dear Passengers?', paragraphs: [
        'Los campos de desarrollador y editor de Steam muestran FLEXUS. Valve opera Steam, pero no desarrolla el juego. Sitios con nombres parecidos y guías independientes no pertenecen al estudio por usar la marca o imágenes oficiales.',
        'Una cuenta social se trata como oficial cuando está enlazada por Steam, el sitio del estudio u otra referencia verificable. Para una cita personal, conservamos nombre, publicación, fecha y contexto.'
      ]},
      { id: 'declaraciones', kicker: 'LO QUE DIJO FLEXUS', heading: '¿Qué planes ha anunciado el desarrollador?', paragraphs: [
        `En el [[${officialUrls.kyivWishlists}|anuncio de Games Gathering Kyiv]], FLEXUS comunicó que Dear Passengers ya figuraba en más de tres millones de listas de deseados en Steam.`,
        'La [[/es/dear-passengers-fecha-de-lanzamiento/|fecha de lanzamiento de Dear Passengers]] que figura en Steam corresponde a la versión de Windows. En entrevista, un cofundador habló de una build para Gamescom y una demo pública posterior. Steam aún no ofrece esa demo.',
        'FLEXUS comunicó que el juego había alcanzado dos millones de listas de deseados el 31 de julio. Esa cifra refleja interés, no ventas, descargas ni jugadores activos.'
      ]},
      { id: 'limites', kicker: 'DATOS AUSENTES', heading: '¿Qué no sabemos sobre la producción?', paragraphs: [
        'El estudio ha identificado Unity como motor del juego. Aún no ha publicado la versión exacta, el presupuesto, la composición final del equipo ni el calendario detallado.',
        'La experiencia previa de una empresa en móvil no confirma Android para Dear Passengers. Tampoco una oferta de empleo prueba por sí sola la tecnología o el contenido del juego. La [[/es/dear-passengers-noticias/|cronología]] cambia solo con información atribuible.'
      ]},
    ],
    localContext: [
      '“Desarrollador”, “quién hizo el juego”, “estudio” y “empresa” comparten intención. Steam distingue desarrollador y editor, aunque aquí ambos sean FLEXUS.',
      'FLEXUS no se traduce ni se confunde con Valve. La marca permanece idéntica en contenido y datos estructurados.',
      'Las cifras de wishlist siempre llevan “según FLEXUS” para que una declaración de marketing no parezca medición independiente.'
    ],
    faqs: [
      { question: '¿Quién desarrolla Dear Passengers?', answer: 'FLEXUS, que también figura como editor.' },
      { question: '¿Valve desarrolla el juego?', answer: 'No. Valve opera Steam; FLEXUS es el desarrollador.' },
      { question: '¿Qué motor utiliza?', answer: 'FLEXUS confirmó el uso de Unity en sus respuestas del 2 de octubre.' },
      { question: '¿FLEXUS confirmó una demo?', answer: 'Confirmó el plan de Gamescom y una demo posterior, sin fecha.' },
      { question: '¿A qué se refieren los tres millones?', answer: 'El juego figuraba en más de tres millones de listas de deseados de Steam según FLEXUS. Esa cifra no mide jugadores activos.' },
      { question: '¿Tendrá versión móvil?', answer: 'No se ha anunciado; Windows es la única plataforma.' },
    ], related: ['dear-passengers-noticias', 'dear-passengers-demo', 'dear-passengers-fecha-de-lanzamiento', 'dear-passengers-caracteristicas-confirmadas'],
  },
  {
    slug: 'juegos-parecidos-a-dear-passengers', englishPath: '/games-like-dear-passengers/',
    keyword: 'juegos parecidos a Dear Passengers', title: 'Juegos Parecidos a Dear Passengers: Cooperativo, Física y Caos',
    description: 'Juegos parecidos a Dear Passengers por mecánica: R.E.P.O., Lethal Company, Overcooked! 2 y Sky Team, con semejanzas y diferencias.',
    eyebrow: 'COMPARACIÓN POR MECÁNICAS', h1: '¿Qué juegos son parecidos a Dear Passengers?',
    intro: 'Quien busca juegos parecidos a Dear Passengers puede querer coordinación, física caótica, tareas simultáneas o un tema de vuelo. La lista relaciona cada recomendación con una característica confirmada y también explica la diferencia.',
    answer: 'R.E.P.O. se acerca por física y coordinación; Lethal Company por riesgo y comunicación; Overcooked! 2 por reparto de servicio bajo presión; y Sky Team por cooperación en el puesto de pilotaje. Ninguno reproduce exactamente la combinación aún no publicada de pilotaje, cabina, pasajeros y carga.',
    note: 'Dear Passengers no tiene demo pública. Comparamos conceptos oficiales, no experiencia personal, calidad, duración o equivalencia total.',
    heroImage: '/images/hero-bg.webp', heroAlt: 'Cabina oficial para la guía de juegos parecidos a Dear Passengers',
    confirmed: ['Cooperativo online', 'Física de pasajeros y objetos', 'Responsabilidades simultáneas', 'Riesgo a cambio de mayor pago'], unknown: ['Ritmo final', 'Progresión y repetición', 'Grupos de más de cuatro', 'Precio y recepción pública'],
    sections: [
      { id: 'criterios', kicker: 'CRITERIOS', heading: '¿Qué hace que un juego se parezca a Dear Passengers?', paragraphs: [
        'Usamos cuatro ejes confirmados: coordinación online, objetos físicos, tareas en zonas diferentes y elección de riesgo por recompensa. Tener un avión no basta; ser cooperativo tampoco. Cada alternativa puede acercarse en un eje y alejarse en los demás.',
        'Sin demo pública no se pueden comparar duración, dificultad, progresión o sensación de control. Cuando haya una versión jugable, la metodología deberá registrar qué se probó realmente.'
      ]},
      { id: 'fisica', kicker: 'FÍSICA Y RIESGO', heading: '¿R.E.P.O. y Lethal Company son similares?', paragraphs: [
        'R.E.P.O. es relevante por manipulación física y errores colectivos. Lethal Company se acerca por objetivos de grupo, riesgo y comunicación. Ambos tienen identidad y atmósfera propias; ninguno ofrece servicio de pasajeros y pilotaje de una aerolínea.',
        'La etiqueta social “friendslop” explica parte del atractivo, pero no iguala género, sistemas o capacidad. Dear Passengers se presenta como acción, aventura, indie y comedia cooperativa.'
      ]},
      { id: 'servicio', kicker: 'SERVICIO Y VUELO', heading: '¿Qué aportan Overcooked! 2 y Sky Team?', paragraphs: [
        'Overcooked! 2 se acerca al reparto de tareas de servicio en un espacio estrecho bajo presión, pero no tiene vuelo o física de pasajeros. Es útil para grupos interesados en el ritmo de atención de cabina.',
        'Sky Team es un juego de mesa para dos personas centrado en coordinación en cabina de pilotaje. No es un videojuego en tiempo real. Para física espontánea, R.E.P.O. es más cercano; para servicio, Overcooked! 2. Precio, idioma y plataforma deben comprobarse en cada tienda oficial.'
      ]},
    ],
    localContext: [
      '“Juegos parecidos”, “juegos como” y “alternativas” expresan descubrimiento. Preferimos “juegos parecidos a Dear Passengers” porque no promete un sustituto idéntico.',
      'Precio regional y soporte de español cambian; la comparación se centra en mecánicas duraderas y dirige a las tiendas oficiales.',
      'No afirmamos experiencia en primera persona con Dear Passengers porque no existe una build pública.'
    ],
    faqs: [
      { question: '¿Qué juegos se parecen?', answer: 'R.E.P.O., Lethal Company, Overcooked! 2 y Sky Team por aspectos diferentes.' },
      { question: '¿Es como Lethal Company?', answer: 'Comparte cooperación, riesgo y comunicación, pero tema y tareas son distintos.' },
      { question: '¿Es un juego de terror?', answer: 'No está clasificado como terror; la presentación destaca comedia y caos cooperativo.' },
      { question: '¿Hay otro cooperativo de aviones?', answer: 'Sky Team comparte coordinación de pilotaje, pero es un juego de mesa.' },
      { question: '¿Qué jugar mientras tanto?', answer: 'R.E.P.O. para física, Lethal Company para riesgo u Overcooked! 2 para servicio.' },
      { question: '¿Estos juegos están en español?', answer: 'El soporte varía; comprueba la tabla de idiomas de cada tienda.' },
    ], related: ['dear-passengers-como-jugar', 'dear-passengers-caracteristicas-confirmadas', 'dear-passengers-cuantos-jugadores', 'dear-passengers-fecha-de-lanzamiento'],
  },
];

export const spanishHomeGuide: SpanishGuide = {
  modifiedDate: '2026-12-31', verifiedDate: '31 de diciembre de 2026', slug: '', englishPath: '/', keyword: 'juego Dear Passengers',
  title: 'Juego Dear Passengers: Guía Completa en Español',
  description: 'Dear Passengers llegará a Windows según la previsión de Steam para el primer trimestre de 2027. Consulta el cooperativo de hasta cuatro jugadores y el acceso a la demo.',
  eyebrow: 'GUÍA EN ESPAÑOL · VERIFICADA EL 31/12/2026', h1: 'Juego Dear Passengers: información verificada en español',
  intro: 'En Dear Passengers pilotas y atiendes la cabina de la peor aerolínea del mundo. Puedes volar solo o repartir las tareas con amigos. Steam sitúa el lanzamiento en el primer trimestre de 2027.',
  answer: 'Dear Passengers está previsto para Windows en Steam entre enero y marzo de 2027. FLEXUS confirma salas de hasta cuatro jugadores. Todavía no hay fecha exacta, precio, descarga de prueba pública ni español entre los idiomas anunciados.',
  note: 'La guía prioriza Steam, vídeos oficiales de FLEXUS y entrevistas directas. Los resultados locales ayudan a identificar vocabulario y dudas, pero no pueden crear fechas, precios, cantidad de jugadores o soporte de idioma.',
  heroImage: '/images/hero-bg.webp', heroAlt: 'Imagen oficial de la cabina en la guía en español del juego Dear Passengers',
  confirmed: ['Primer trimestre de 2027 para Windows', 'Un jugador y cooperativo online de hasta cuatro personas', 'Puesto de pilotaje, cabina, pasajeros y carga', 'Requisitos mínimos publicados', 'Español no disponible en el juego'],
  unknown: ['Fecha y precio regional', 'Salas de más de cuatro jugadores', 'Consolas y crossplay', 'Fecha de la demo pública', 'Requisitos recomendados'],
  sections: [
    { id: 'que-es', kicker: 'RESPUESTA RÁPIDA', heading: '¿Qué es el juego Dear Passengers?', paragraphs: [
      'Dear Passengers es un juego de acción, aventura y cooperación desarrollado y publicado por FLEXUS. La tripulación debe llevar pasajeros y carga al destino mientras una aeronave poco fiable genera problemas. Una persona pilota; las demás pueden servir, controlar la cabina y resolver incidentes.',
      'Steam confirma modo individual y cooperativo online. La turbulencia afecta a los pasajeros y al equipaje. FLEXUS ha explicado que habrá progresión entre vuelos, aunque aún no detalla las recompensas.'
    ]},
    { id: 'demanda', kicker: 'PRECIO Y COOPERATIVO', heading: '¿Qué conviene comprobar antes de jugar con amigos?', paragraphs: [
      'Para preparar la compra, comprueba el [[/es/precio-de-dear-passengers/|precio de Dear Passengers]] en tu región. Steam todavía no muestra un importe ni ofrece reservas.',
      'Si juegas con amigos, consulta [[/es/dear-passengers-cuantos-jugadores/|cómo organizar una sala]]. Podréis entrar por invitación o con un código y jugar en pareja sin tener que completar el grupo.'
    ]},
    { id: 'estado', kicker: 'ESTADO DEL PRODUCTO', heading: '¿Cuál es el estado de lanzamiento, demo e idioma?', paragraphs: [
      `Según [[${officialUrls.kyivWishlists}|Games Gathering Kyiv]], Dear Passengers superó los tres millones de listas de deseados. El 27 de diciembre de 2026 figuraba en el [[${officialUrls.steamTopWishlists}|segundo puesto de Steam Top Wishlists]]. La posición puede cambiar.`,
      'Si quieres saber [[/es/dear-passengers-fecha-de-lanzamiento/|cuándo sale Dear Passengers]], Steam señala el primer trimestre de 2027 para PC. FLEXUS anunció planes de pruebas cerradas y recomendó seguir su Discord. Steam aún no ofrece demo ni registro abierto.',
      'La tienda se puede navegar en español, pero la tabla del producto marca Español de España como no disponible. Esta web explica el producto en español; no afirma que Dear Passengers incluya menús, voces o subtítulos en el idioma.'
    ]},
    { id: 'metodo', kicker: 'FUENTES Y CORRECCIONES', heading: '¿Cómo verificamos Dear Passengers?', paragraphs: [
      'Steam es la fuente principal para plataforma, modos, idioma y hardware. Los vídeos prueban escenas, no especificaciones completas. Las entrevistas dan contexto a planes de demo. Cada dato sensible al tiempo lleva fecha y cada ausencia se mantiene como “desconocido”.',
      'Para saber qué juego estás viendo, comprueba que el enlace de Steam incluya el número 4534960 y que tanto el desarrollador como el editor sean FLEXUS. Otros juegos de aviación tienen sus propios precios y fechas.'
    ]},
  ],
  localContext: [
    'En la ficha de Steam, busca el número 4534960 y comprueba que FLEXUS figure tanto en desarrollo como en edición. Puedes añadir el juego a la lista de deseados.',
    'Si el enlace lleva a la demo 5734740, verás el nombre de Bonkworks. Esa demostración corresponde a ALL PASSENGERS BUCKLE UP, un juego para un máximo de seis personas.',
    'La fecha del 12 de enero de 2027 también corresponde al juego de Bonkworks. Para el de FLEXUS aún no hay un día concreto.'
  ],
  faqs: [
    { question: '¿Cuándo sale el juego Dear Passengers?', answer: 'Steam indica el primer trimestre de 2027 para Windows, sin mes ni día concretos.' },
    { question: '¿Está disponible en español?', answer: 'No. Steam marca el español como no disponible en el producto.' },
    { question: '¿Cuántos jugadores pueden jugar?', answer: 'Se puede jugar solo o en cooperativo online con un máximo actual de cuatro personas.' },
    { question: '¿Se puede descargar?', answer: 'Todavía no; solo se puede añadir a la lista de deseados.' },
    { question: '¿Tiene demo?', answer: 'Hay una demo pública planeada, pero no existe acceso o fecha ahora.' },
    { question: '¿Cuáles son los requisitos mínimos?', answer: 'Windows 10 64 bits, i5 2,5 GHz, 8 GB RAM, GTX 1060 o RX 6600 XT, DirectX 12 y 4 GB.' },
  ], related: ['juego-dear-passengers', 'dear-passengers-como-jugar', 'dear-passengers-fecha-de-lanzamiento', 'dear-passengers-cuantos-jugadores'],
};

export const spanishGuideBySlug = new Map(spanishGuides.map((guide) => [guide.slug, guide]));
export const spanishGuideByEnglishPath = new Map(spanishGuides.map((guide) => [guide.englishPath, guide]));
