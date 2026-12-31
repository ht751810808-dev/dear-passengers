import type { Metadata } from 'next';
import Link from 'next/link';
import PriceGuidePage from '@/components/PriceGuidePage';

const PAGE_URL = 'https://dearpassengers.net/es/precio-de-dear-passengers/';
const STEAM_URL = 'https://store.steampowered.com/app/4534960/Dear_Passengers/?l=spanish';
const COMMUNITY_URL = 'https://steamcommunity.com/app/4534960/discussions/0/579425364008468733/';
const faqs = [
  { question: '¿Cuál es el precio de Dear Passengers?', answer: 'El precio de Dear Passengers no tiene una cifra oficial. FLEXUS solo ha indicado que estará en línea con juegos similares del género.' },
  { question: '¿Dear Passengers será gratis?', answer: 'Aún no se sabe. Añadirlo a la lista de deseados es gratis. Eso no te da una copia del juego.' },
  { question: '¿Cuánto costará en euros?', answer: 'La cifra en euros sigue sin publicarse; no debe calcularse desde una estimación en dólares.' },
  { question: '¿Hay reserva o edición especial?', answer: 'No. El precio de Dear Passengers, las ediciones, la reserva y los descuentos de lanzamiento siguen sin anunciarse.' },
  { question: '¿Dónde se comprobará el precio?', answer: 'El precio de Dear Passengers debe aparecer en Steam App 4534960 o en un anuncio atribuible a FLEXUS.' },
];

export const metadata: Metadata = {
  title: { absolute: 'Precio de Dear Passengers: coste y estado en Steam' },
  description: 'El precio de Dear Passengers aún no tiene cifra. Comprueba coste en euros, si será gratis, ediciones, reserva, descuentos y la fuente oficial de Steam.',
  alternates: { canonical: '/es/precio-de-dear-passengers/', languages: { en: '/dear-passengers-price/', es: '/es/precio-de-dear-passengers/', cs: '/cs/cena-dear-passengers/', it: '/it/prezzo-di-dear-passengers/', tr: '/tr/dear-passengers-parali-mi/', 'pt-BR': '/pt-br/dear-passengers-preco/', 'x-default': '/dear-passengers-price/' } },
  openGraph: { title: 'Precio de Dear Passengers: estado oficial', description: 'Guía española del coste, modelo comercial y campos regionales aún no publicados.', url: PAGE_URL, locale: 'es_ES', type: 'article', images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: 'Guía del precio de Dear Passengers y su estado en Steam' }] },
};
const articleSchema = { '@context': 'https://schema.org', '@type': 'Article', description: metadata.description, image: 'https://dearpassengers.net/images/og-image.png', inLanguage: 'es-ES', headline: 'Precio de Dear Passengers: coste y estado en Steam', mainEntityOfPage: PAGE_URL, datePublished: '2026-08-27', dateModified: '2026-12-31', author: { '@type': 'Organization', name: 'Equipo editorial en español de DearPassengers.net' }, publisher: { '@type': 'Organization', name: 'DearPassengers.net', url: 'https://dearpassengers.net/' }, citation: [STEAM_URL, COMMUNITY_URL] };
const breadcrumbSchema = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Dear Passengers en español', item: 'https://dearpassengers.net/es/' }, { '@type': 'ListItem', position: 2, name: 'Fecha de lanzamiento', item: 'https://dearpassengers.net/es/dear-passengers-fecha-de-lanzamiento/' }, { '@type': 'ListItem', position: 3, name: 'Precio', item: PAGE_URL }] };
const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((item) => ({ '@type': 'Question', name: item.question, acceptedAnswer: { '@type': 'Answer', text: item.answer } })) };

export default function SpanishPricePage() { return <>
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
  <PriceGuidePage locale="es" languageHref="/dear-passengers-price/" eyebrow="PRECIO · CAMPOS OFICIALES" h1="Precio de Dear Passengers: coste y estado en Steam"
    intro={<><strong>FLEXUS aún no ha anunciado el precio de Dear Passengers.</strong> Puedes añadir el juego a tu lista de deseados en Steam sin pagar. Esa acción sirve para recibir avisos. Para reservar una copia o consultar el importe en euros, habrá que esperar a que se abra la venta.</>}
    checked="31 de diciembre de 2026" note="Comprobamos el importe en Steam y en los anuncios de FLEXUS. Las comparaciones con otros juegos son estimaciones."
    breadcrumbHome="Dear Passengers en español" breadcrumbParent="Fecha de lanzamiento" parentHref="/es/dear-passengers-fecha-de-lanzamiento/" parentHrefLang="es" pageLabel="Precio"
    meta={['Publicado el 27 de agosto de 2026', 'Cifra: desconocida', 'Acceso: lista de deseados']} tocLabel="CONTROL DE PRECIO"
    statusHeading="Estado del precio de Dear Passengers" statusHeaders={['Campo', 'Estado', 'Prueba']} statusRows={[
      { label: 'Precio numérico', status: 'No publicado', evidence: 'Sin panel de compra' }, { label: 'Orientación de FLEXUS', status: 'Mercado del género', evidence: 'Respuesta moderada', confirmed: true }, { label: 'Free to Play', status: 'No confirmado', evidence: 'Sin licencia gratuita' }, { label: 'Euros y monedas regionales', status: 'No publicados', evidence: 'Sin paquete activo' },
    ]}
    confirmedLabel="CONFIRMADO" confirmedTitle="Solo una orientación general" confirmed={['FLEXUS menciona juegos similares', 'Steam App 4534960 es la ficha real', 'Lanzamiento previsto para el primer trimestre de 2027']}
    unknownLabel="DESCONOCIDO" unknownTitle="Sin cifra ni edición" unknown={['Precio en euros o dólares', 'Modelo gratuito o de pago', 'Reserva, ediciones y descuentos']}
    sections={[
      { id: 'respuesta', kicker: 'RESPUESTA DIRECTA', heading: '¿Cuánto costará Dear Passengers?', paragraphs: [<><strong>El precio de Dear Passengers sigue sin cifra.</strong> Un moderador oficial respondió que estará en línea con el precio habitual de juegos similares del género, pero no dio número. Convertir comparaciones de otros títulos en una cifra sería una estimación, no un anuncio.</>]},
      { id: 'gratis', kicker: 'MODELO COMERCIAL', heading: '¿Qué indica la etiqueta Free to Play sobre el precio de Dear Passengers?', paragraphs: [<>Si ves esa etiqueta en Steam, recuerda que la comunidad puede sugerirla. Solo FLEXUS o la tienda pueden confirmar el precio de Dear Passengers. Todavía no hay una licencia gratuita ni una opción de compra.</>]},
      { id: 'euros', kicker: 'ESPAÑA Y REGIONES', heading: 'Precio de Dear Passengers en euros', paragraphs: [<>No hay precio de Dear Passengers en euros, pesos ni otra moneda. Steam puede usar valores regionales e impuestos locales, por lo que una conversión previa sería engañosa. El precio de Dear Passengers se registrará cuando la ficha oficial muestre cada campo regional.</>]},
      { id: 'comprobar', kicker: 'VERIFICACIÓN', heading: 'Cómo comprobar el precio de Dear Passengers', paragraphs: [<>Abre <a href={STEAM_URL} target="_blank" rel="noopener noreferrer">Steam App 4534960</a>, verifica FLEXUS y busca el panel de compra. La respuesta del <a href={COMMUNITY_URL} target="_blank" rel="noopener noreferrer">foro oficial</a> no menciona ninguna cifra concreta. Evita claves, reservas y descargas que inventen el precio de Dear Passengers.</>]},
    ]}
    faqsHeading="Preguntas sobre el precio de Dear Passengers" faqs={faqs} sourcesHeading="Fuentes del precio de Dear Passengers"
    sourcesIntro={<>La ficha oficial de <a href={STEAM_URL} target="_blank" rel="noopener noreferrer">Steam</a> todavía no permite comprar el juego. El <a href={COMMUNITY_URL} target="_blank" rel="noopener noreferrer">debate oficial</a> aporta la única orientación general. Ninguna fuente publica aún el precio de Dear Passengers.</>}
    relatedHeading="Siguientes comprobaciones" related={[{ href: '/es/dear-passengers-fecha-de-lanzamiento/', label: 'Fecha de lanzamiento', hrefLang: 'es' }, { href: '/es/dear-passengers-descargar/', label: 'Descarga segura', hrefLang: 'es' }, { href: '/dear-passengers-steam/', label: 'Ficha Steam', hrefLang: 'en' }]}
    steamLabel="Comprobar Steam" parentLabel="Volver al lanzamiento" heroAlt="Avión de Dear Passengers en la guía de precios para España" />
</>; }
