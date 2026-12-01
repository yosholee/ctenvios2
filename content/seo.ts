import { site } from "@/content/landing";

export interface SeoFaqItem {
  question: string;
  answer: string;
}

export interface ServicePageContent {
  slug: string;
  eyebrow: string;
  title: string;
  description: string;
  intro: string;
  priceInfo: string;
  timeInfo: string;
  benefits: string[];
  faqs: SeoFaqItem[];
  whatsappText: string;
}

export interface BlogPostContent {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  readTime: string;
  paragraphs: string[];
  image?: string;
  imageAlt?: string;
  cta?: {
    whatsappText: string;
    label: string;
    secondaryHref: string;
    secondaryLabel: string;
  };
}

export const servicePages: ServicePageContent[] = [
  {
    slug: "envios-cuba-miami",
    eyebrow: "Agencia en Hialeah",
    title: "Agencia de envíos a Cuba en Miami: $0.99/lb todo diciembre",
    description:
      "Agencia de envíos a Cuba en Hialeah Gardens, Miami: envío marítimo puerta a puerta con los precios de diciembre todos los días — $0.99/lb en alimentos, aseo, medicina, ropa y calzado y $1.45/lb en artículos duraderos, desde el Black Friday hasta Año Nuevo. Cajas fijas desde $30, tracking incluido y cotización por WhatsApp.",
    intro:
      "Atendemos en 10230 NW 80th Ave, Hialeah Gardens. Envíos marítimos a toda Cuba, tarifas por libra, cajas fijas y seguimiento desde que recibimos el paquete hasta la entrega.",
    priceInfo:
      "Desde el Black Friday hasta Año Nuevo: $0.99/lb para alimentos, aseo, medicina, ropa y calzado, y $1.45/lb para artículos duraderos, todos los días. Antes $1.99/lb. Cajas fijas desde $30. Mínimo 15 lb en tarifas por libra.",
    timeInfo:
      "El tiempo depende de la ruta marítima y de aduana en Cuba. Al cotizar te damos un estimado según destino, tipo de carga y tarifa vigente.",
    benefits: [
      "Atención local en Hialeah Gardens.",
      "Entrega puerta a puerta en Cuba.",
      "Cotización por WhatsApp.",
      "Tracking con número de orden o HBL.",
    ],
    faqs: [
      {
        question: "¿Dónde está CT Envios en Miami?",
        answer:
          "En 10230 NW 80th Ave, Hialeah Gardens, FL 33016. También cotizamos por WhatsApp.",
      },
      {
        question: "¿Qué necesito para abrir un envío?",
        answer:
          "Datos del remitente y del destinatario, contenido del paquete y si vas por libra o por caja fija.",
      },
      {
        question: "¿Cuánto demora?",
        answer:
          "El tiempo depende de la ruta marítima y de aduana en Cuba. Al cotizar te damos un estimado según destino, tipo de carga y tarifa vigente. Si tu envío lleva medicinas, revisa el [envío de medicamentos a Cuba](/envio-medicamentos-cuba).",
      },
    ],
    whatsappText: "Hola, quiero cotizar un envío a Cuba desde la agencia de Hialeah.",
  },
  {
    slug: "envios-maritimos-cuba",
    eyebrow: "Marítimo",
    title: "Envíos marítimos a Cuba desde Miami",
    description:
      "Envíos marítimos a Cuba con tarifas por libra, cajas fijas, entrega puerta a puerta y tracking desde Hialeah Gardens.",
    intro:
      "El marítimo es la vía de CT Envios para paquetes familiares y carga consolidada: mejor precio por libra, entrega en puerta y seguimiento en cada etapa.",
    priceInfo:
      "Desde el Black Friday hasta Año Nuevo: $0.99/lb para alimentos, aseo, medicina, ropa y calzado, y $1.45/lb para artículos duraderos, todos los días. Antes $1.99/lb. Mínimo 15 lb. Cajas fijas desde $30.",
    timeInfo:
      "No hay un plazo fijo para todos los destinos. El estimado se confirma al cotizar, según provincia, aduana y tipo de carga.",
    benefits: [
      "Mejor costo por libra en volumen.",
      "Entrega puerta a puerta.",
      "Tracking en tiempo real.",
      "Asesoría para declarar el contenido.",
    ],
    faqs: [
      {
        question: "¿Cuánto demora un envío marítimo a Cuba?",
        answer:
          "Depende de la ruta y de aduana. Pide un estimado por WhatsApp con destino y tipo de paquete.",
      },
      {
        question: "¿Qué conviene enviar por marítimo?",
        answer:
          "Alimentos no perecederos, aseo, ropa, medicinas permitidas, misceláneas y electrodomésticos o muebles a $1.45/lb. Las medicinas permitidas van en la tarifa de $0.99/lb, junto con alimentos, aseo, ropa y calzado.",
      },
    ],
    whatsappText: "Hola, quiero cotizar un envío marítimo a Cuba.",
  },
  {
    slug: "envio-alimentos-cuba",
    eyebrow: "Alimentos",
    title: "Envío de comida a Cuba desde Miami: $0.99/lb",
    description:
      "Envía alimentos, aseo, medicinas, ropa y calzado a Cuba desde Miami: $0.99/lb todos los días, desde el Black Friday hasta Año Nuevo, o cajas fijas de $30 a $65. Entrega puerta a puerta con tracking.",
    intro:
      "Desde el Black Friday hasta Año Nuevo, la tarifa de alimentos, aseo, medicina, ropa y calzado es $0.99/lb todos los días (mínimo 15 lb). También puedes usar cajas fijas si el contenido es alimentos, aseo, ropa o medicinas.",
    priceInfo:
      "$0.99/lb todos los días, desde el Black Friday hasta Año Nuevo, para alimentos, aseo, medicina, ropa y calzado. Cajas 12×12×12 $30, 15×15×15 $60, 16×16×16 $65. Confirma la lista vigente antes de empacar.",
    timeInfo:
      "Va por vía marítima. El estimado de entrega se da al cotizar, según destino y aduana.",
    benefits: [
      "Oferta del período para comida y aseo: $0.99/lb todos los días.",
      "Cajas fijas si no quieres calcular libras.",
      "Recomendaciones de empaque y declaración.",
      "Tracking hasta la puerta.",
    ],
    faqs: [
      {
        question: "¿Qué alimentos se pueden enviar?",
        answer:
          "Sobre todo no perecederos y sellados. Evita productos refrigerados. Valida la lista del día por WhatsApp.",
      },
      {
        question: "¿Cómo evito problemas en aduana?",
        answer:
          "Declara cada ítem con nombre claro (no “misceláneas”), usa empaque firme y no mezcles restringidos.",
      },
      {
        question: "¿Puedo enviar medicinas junto con los alimentos?",
        answer:
          "Sí, pero en bulto aparte y declaradas por su nombre. Las medicinas permitidas van en la misma tarifa de $0.99/lb todos los días, desde el Black Friday hasta Año Nuevo; revisa los detalles en el [envío de medicamentos a Cuba](/envio-medicamentos-cuba).",
      },
    ],
    whatsappText: "Hola, quiero enviar alimentos a Cuba. ¿Me cotizan?",
  },
  {
    slug: "envio-electrodomesticos-cuba",
    eyebrow: "Electrodomésticos",
    title: "Envío de electrodomésticos a Cuba",
    description:
      "Envía electrodomésticos, piezas y muebles a Cuba. Desde el Black Friday hasta Año Nuevo, $1.45/lb para artículos duraderos, todos los días, mínimo 15 lb, desde Hialeah Gardens.",
    intro:
      "Desde el Black Friday hasta Año Nuevo, CT Envios mueve artículos duraderos — electrodomésticos, piezas y muebles — a $1.45/lb todos los días (mínimo 15 lb). Cotizamos equipos grandes uno a uno por peso y volumen.",
    priceInfo:
      "Desde el Black Friday hasta Año Nuevo: $1.45/lb para artículos duraderos (electrodomésticos, piezas y muebles), todos los días. Antes $1.99/lb. Equipos voluminosos se cotizan por WhatsApp.",
    timeInfo:
      "Vía marítima. El estimado depende del destino, aduana y si el equipo requiere manejo especial.",
    benefits: [
      "Tarifa del período para artículos duraderos: $1.45/lb todos los días.",
      "Orientación de empaque para frágiles.",
      "Declaración y tracking.",
      "Entrega puerta a puerta.",
    ],
    faqs: [
      {
        question: "¿Qué equipos se envían más?",
        answer:
          "Ventiladores, microondas, freidoras y pequeños equipos de casa permitidos. Confirma el modelo antes de empacar.",
      },
      {
        question: "¿Cómo se calcula el precio?",
        answer:
          "Por libra (mínimo 15 lb) o por cotización si el volumen es alto. Desde el Black Friday hasta Año Nuevo aplica $1.45/lb a esta categoría, todos los días. La ropa, el calzado y las medicinas no van en la tarifa de duraderos: esas categorías van a $0.99/lb.",
      },
    ],
    whatsappText: "Hola, quiero cotizar el envío de un electrodoméstico a Cuba.",
  },
  {
    slug: "cajas-envios-cuba",
    eyebrow: "Cajas fijas",
    title: "Cajas fijas para envíos a Cuba",
    description:
      "Envía a Cuba con tarifa fija: caja 12×12×12 $30, 15×15×15 $60 y 16×16×16 $65. Solo alimentos, aseo, ropa y medicinas.",
    intro:
      "Si no quieres calcular libras, elige una caja y pagas un precio fijo. Las tres medidas admiten solo alimentos, aseo, ropa y medicinas. La 15×15×15 es la recomendada por relación capacidad/precio.",
    priceInfo:
      "Caja 12×12×12: $30. Caja 15×15×15: $60 (recomendada). Caja 16×16×16: $65. El precio incluye envío marítimo a Cuba, entrega en la puerta y número de tracking. No se cobra por libra.",
    timeInfo:
      "Va por vía marítima. El estimado de entrega se confirma al reservar, según destino y aduana.",
    benefits: [
      "Precio fijo: no calculas libras.",
      "Tres tamaños listos para reservar.",
      "Solo alimentos, aseo, ropa y medicinas.",
      "Tracking y entrega puerta a puerta.",
    ],
    faqs: [
      {
        question: "¿Qué puedo meter en una caja fija?",
        answer:
          "Solo alimentos, aseo, ropa y [medicinas](/envio-medicamentos-cuba). Si mezclas [electrodomésticos](/envio-electrodomesticos-cuba) u otra carga, cotiza por libra.",
      },
      {
        question: "¿Cuál caja conviene más?",
        answer:
          "La 15×15×15 a $60 suele ser la mejor relación capacidad/precio. La 12×12×12 ($30) sirve para envíos chicos y la 16×16×16 ($65) si necesitas más espacio.",
      },
      {
        question: "¿Cómo reservo una caja?",
        answer:
          "Escríbenos por WhatsApp con el tamaño. Te confirmamos disponibilidad, destino y cómo entregar el paquete en Hialeah Gardens.",
      },
      {
        question: "¿Qué va en una caja fija?",
        answer:
          "Solo alimentos, aseo, ropa y medicinas. El calzado no va en caja fija: se cotiza por libra.",
      },
    ],
    whatsappText: "Hola, quiero reservar una caja fija para enviar a Cuba.",
  },
  {
    slug: "envio-medicamentos-cuba",
    eyebrow: "Medicamentos",
    title: "Envío de medicamentos a Cuba desde Miami: $0.99/lb",
    description:
      "Envía medicamentos permitidos a Cuba desde Miami: $0.99/lb todos los días, desde el Black Friday hasta Año Nuevo, o en caja fija desde $30. Declara cada medicina por su nombre, sepárala en bulto aparte y cotiza por WhatsApp.",
    intro:
      "Las medicinas van en la misma categoría de $0.99/lb que los alimentos, el aseo, la ropa y el calzado: todos los días, desde el Black Friday hasta Año Nuevo, con mínimo de 15 lb en tarifas por libra. También se admiten en las cajas fijas. Antes de empacar, confirma tu lista por WhatsApp: solo se envían medicinas permitidas.",
    priceInfo:
      "Desde el Black Friday hasta Año Nuevo: $0.99/lb para alimentos, aseo, medicina, ropa y calzado (mínimo 15 lb) y $1.45/lb para artículos duraderos, todos los días. Antes $1.99/lb. Cajas fijas 12×12×12 $30, 15×15×15 $60, 16×16×16 $65 — solo alimentos, aseo, ropa y medicinas.",
    timeInfo:
      "El tiempo depende de la ruta marítima y de aduana en Cuba. Al cotizar te damos un estimado según destino y tipo de carga.",
    benefits: [
      "Medicinas en la tarifa de $0.99/lb todos los días.",
      "Admitidas en caja fija.",
      "Entrega puerta a puerta.",
      "Tracking con número de orden o HBL.",
      "Asesoría para declarar el contenido.",
    ],
    faqs: [
      {
        question: "¿Cuánto cuesta enviar medicamentos a Cuba?",
        answer:
          "$0.99/lb todos los días, desde el Black Friday hasta Año Nuevo (mínimo 15 lb); $1.45/lb para artículos duraderos; o caja fija desde $30. Los precios completos están en [cuánto cuesta enviar a Cuba desde Miami](/blog/cuanto-cuesta-enviar-a-cuba-desde-miami).",
      },
      {
        question: "¿Puedo mandar medicinas en una caja fija?",
        answer:
          "Sí: las [cajas fijas](/cajas-envios-cuba) admiten solo alimentos, aseo, ropa y medicinas.",
      },
      {
        question: "¿Cómo debo declarar las medicinas?",
        answer:
          "Cada artículo con su nombre concreto, nada de «misceláneas»; sepáralas en un bulto aparte de alimentos y aseo.",
      },
      {
        question: "¿Todas las medicinas se pueden enviar?",
        answer:
          "No: solo medicinas permitidas. Confirma tu lista por WhatsApp antes de empacar. La lista general de lo permitido está en [qué se puede enviar a Cuba en 2026](/blog/que-se-puede-enviar-a-cuba-2026).",
      },
      {
        question: "¿Cuánto demora el envío de medicamentos?",
        answer:
          "Depende de la ruta marítima y de la aduana en Cuba; al cotizar te damos el estimado según destino. Los factores que alargan o acortan el plazo están en [cuánto demora un envío marítimo a Cuba](/blog/cuanto-demora-envio-maritimo-cuba).",
      },
    ],
    whatsappText: "Hola, quiero cotizar un envío de medicamentos a Cuba.",
  },
];

export const blogPosts: BlogPostContent[] = [
  {
    slug: "como-abrir-agencia-envios-cuba",
    title:
      "Cómo abrir una agencia de envíos a Cuba con CT Envios: Atlas, tracking y tarifas de socio",
    description:
      "Guía para agencias y emprendedores: vende envíos a Cuba con el respaldo de CT Envios, el sistema Atlas como CRM, tracking en tiempo real para tus clientes y tarifas de socio. Escríbenos por WhatsApp.",
    publishedAt: "2026-10-27",
    readTime: "5 min",
    image: "/images/blog/como-abrir-agencia-envios-cuba.webp",
    imageAlt:
      "Interior de una agencia socia de envíos a Cuba con cajas listas para enviar",
    cta: {
      whatsappText:
        "Hola, leí el artículo de agencias socias y quiero abrir una agencia CT Envios con Atlas.",
      label: "Quiero ser agencia",
      secondaryHref: "/#agencias",
      secondaryLabel: "Ver la sección de agencias",
    },
    paragraphs: [
      "Si vendes envíos a Cuba desde tu negocio — o quieres empezar a venderlos — conoces el problema: el cliente te escribe cada dos días preguntando dónde está su paquete, y tú dependes de llamadas, mensajes sueltos y hojas de cálculo para responder. Operar así cansa, quita tiempo y te hace perder clientes.",
      "La agencia socia de CT Envios funciona al revés: tú atiendes a tus clientes y vendes con tu negocio, y CT Envios mueve la carga marítima hasta la puerta en Cuba. Nosotros consolidamos y transportamos; tú ganas clientes y comisión, con tarifas preferenciales de socio que se definen según tu zona y tu volumen.",
      "El centro de la operación es Atlas, nuestro sistema, incluido para las agencias socias. Desde un solo panel gestionas tus órdenes, tus clientes y tus métricas: ves qué vendiste, qué está en tránsito y qué ya se entregó. Tu equipo trabaja con usuarios, roles y permisos propios, con autonomía y con el respaldo de CT Envios.",
      "Para tu cliente final, la diferencia se nota en el tracking: cada paquete se sigue en tiempo real, desde que se recibe hasta la entrega en la puerta en Cuba. Y los tiempos que das son los tiempos reales de la ruta marítima y la aduana: estimados honestos al cotizar, sin prometer fechas imposibles que después te reclamen a ti.",
      "No empiezas desde cero: entras a una red que ya opera, con más de 15,000 envíos movidos y una [agencia en Hialeah Gardens](/envios-cuba-miami) con 4.8 estrellas y 128 reseñas en Google. Esa reputación también respalda a tu negocio frente a tus clientes.",
      "¿Qué necesitas para asociarte? Primero, escríbenos por WhatsApp: es el único canal para abrir una agencia socia, y por ahí revisamos tu caso y tus tarifas de socio. Segundo, debes contar con todo lo necesario para operar en regla y cumplir las leyes y regulaciones vigentes de Estados Unidos y de Cuba aplicables a los envíos de paquetería. Sin eso no se puede trabajar con nosotros.",
      "Si cumples eso, el arranque es simple: conversamos por WhatsApp, activamos tu cuenta en Atlas y empiezas a vender. Escríbenos al (754) 277-8810 y dile al equipo que quieres abrir una agencia CT Envios con Atlas.",
    ],
  },
  {
    slug: "cuanto-cuesta-enviar-a-cuba-desde-miami",
    title: "Cuánto cuesta enviar a Cuba desde Miami",
    description:
      "Precios actuales de CT Envios: desde $0.99/lb, cajas fijas desde $30 y cómo cotizar por WhatsApp.",
    publishedAt: "2026-02-26",
    readTime: "5 min",
    image: "/images/blog/cuanto-cuesta-enviar-cuba.webp",
    imageAlt:
      "Caja de envío sobre una báscula industrial en el almacén de CT Envios",
    paragraphs: [
      "Desde el Black Friday hasta Año Nuevo, el envío marítimo a Cuba desde Miami tiene dos precios regulares, todos los días: $0.99/lb para alimentos, aseo, medicina, ropa y calzado, y $1.45/lb para artículos duraderos, con mínimo de 15 lb en tarifas por libra. Antes $1.99/lb.",
      "Si no quieres calcular libras, hay [cajas fijas](/cajas-envios-cuba): 12×12×12 por $30, 15×15×15 por $60 y 16×16×16 por $65. En caja solo se admite alimentos, aseo, ropa y medicinas.",
      "El precio final también depende del contenido y de aduana. Una cotización útil incluye peso o tamaño de caja, lista de artículos y destino en Cuba.",
      "Estos dos precios valen todos los días del período, desde el Black Friday hasta Año Nuevo. Cotiza el día que vas a enviar: la tarifa vigente cambia el total más que cualquier calculadora genérica.",
      "Escríbenos por WhatsApp con fotos o lista del paquete. Te devolvemos tarifa, estimado de tiempo y si conviene caja o libra.",
    ],
  },
  {
    slug: "que-se-puede-enviar-a-cuba-2026",
    title: "Qué se puede enviar a Cuba en 2026",
    description:
      "Artículos permitidos y cómo preparar el paquete para envíos a Cuba desde Miami con CT Envios.",
    publishedAt: "2026-02-26",
    readTime: "6 min",
    image: "/images/blog/que-se-puede-enviar-cuba.webp",
    imageAlt:
      "Caja abierta con alimentos, aseo, medicinas, ropa y calzado listos para enviar a Cuba",
    paragraphs: [
      "Lo más enviado desde Miami es ropa, aseo, alimentos no perecederos, medicinas permitidas y pequeños electrodomésticos. En CT Envios las cajas fijas solo aceptan alimentos, aseo, ropa y medicinas.",
      "Declara cada cosa con nombre concreto: “latas de atún”, “jabón de tocador”, “ropa de niño”. Evita la palabra “misceláneas”.",
      "Si mezclas comida y equipos, sepáralos por bolsas o cajas internas. Eso ayuda en la revisión y en el tracking de incidencias.",
      "No envíes armas, explosivos, drogas, dinero en efectivo, perecederos mal empacados ni nada que viole las reglas de EE. UU. o de Cuba.",
      "Toma fotos del contenido y de la caja cerrada. Si hay una reclamación, ese registro acelera el caso.",
      "Las reglas de aduana cambian. Antes de cerrar la caja, confirma la lista del día por WhatsApp.",
    ],
  },
  {
    slug: "cuanto-demora-envio-maritimo-cuba",
    title: "¿Cuánto demora un envío marítimo a Cuba? Tiempos y claves",
    description:
      "El tiempo de un envío marítimo a Cuba depende de la ruta, la aduana y tu provincia. Qué lo acorta, qué lo demora y cómo pedir un estimado real para tu destino.",
    publishedAt: "2026-02-26",
    readTime: "4 min",
    image: "/images/blog/cuanto-demora-envio-maritimo.webp",
    imageAlt:
      "Barco portacontenedores navegando hacia la costa de Cuba al atardecer",
    paragraphs: [
      "No hay un único plazo para toda Cuba. El tiempo sale de la ruta marítima, la aduana y el reparto en destino.",
      "Al cotizar, pide [el estimado para tu provincia](/blog/enviar-paquetes-a-cuba-por-provincia), no un promedio genérico. Oriente y occidente no se mueven igual.",
      "Una declaración clara y un empaque correcto bajan revisiones extra. El contenido ambiguo alarga la liberación.",
      "Usa el tracking en ctenvios.com/tracking con tu orden o HBL. Si una etapa se queda quieta, escribe por WhatsApp con el número y el destinatario.",
    ],
  },
  {
    slug: "como-rastrear-un-envio-a-cuba",
    title: "Cómo rastrear un envío a Cuba: tracking por orden o HBL",
    description:
      "Rastrea tu paquete a Cuba en minutos: entra al tracking de CT Envios con tu número de orden o HBL y mira recibido, en tránsito, aduana, en reparto y entregado.",
    publishedAt: "2026-04-09",
    readTime: "4 min",
    image: "/images/blog/como-rastrear-envio-cuba.webp",
    imageAlt:
      "Mano con un celular mostrando el tracking de un envío a Cuba",
    paragraphs: [
      "Entra a /tracking e ingresa el número de orden o el HBL. Verás el estado actualizado del paquete.",
      "Las etapas habituales son: recibido en Hialeah, en tránsito, aduana en Cuba, en reparto y entregado.",
      "Si el estado no cambia varios días, primero compara con [el estimado de esa etapa](/blog/cuanto-demora-envio-maritimo-cuba). No todo silencio es un problema.",
      "Para soporte, manda tracking, nombre del destinatario y un teléfono. Con eso el equipo puede revisar el caso sin ir y venir.",
    ],
  },
  {
    slug: "articulos-prohibidos-cuba",
    title: "Artículos prohibidos en envíos a Cuba",
    description:
      "Qué no enviar a Cuba para evitar retenciones, demoras o decomisos.",
    publishedAt: "2026-02-26",
    readTime: "5 min",
    image: "/images/blog/articulos-prohibidos-cuba.webp",
    imageAlt:
      "Inspección aduanera de una caja con artículos prohibidos para enviar a Cuba",
    paragraphs: [
      "Un solo artículo restringido puede frenar todo el paquete. Si dudas, pregunta antes de empacar.",
      "No se aceptan armas, municiones, explosivos, drogas, dinero en efectivo ni material que viole embargo o transporte internacional.",
      "Los perecederos sin empaque adecuado y los productos sin etiqueta también generan rechazo o revisión larga.",
      "En [cajas fijas](/cajas-envios-cuba) de CT Envios solo van alimentos, aseo, ropa y medicinas. El resto va por libra, según la oferta del día.",
      "Manda foto del artículo por WhatsApp. Resolverlo en Hialeah es más barato que resolverlo en aduana.",
    ],
  },
  {
    slug: "enviar-planta-electrica-a-cuba-desde-miami",
    title: "Cómo enviar una planta eléctrica a Cuba desde Miami",
    description:
      "Guía para enviar una planta eléctrica (generador) a Cuba: qué confirmar antes, empaque, tarifa de diciembre para artículos duraderos ($1.45/lb) y tracking puerta a puerta.",
    publishedAt: "2026-10-23",
    readTime: "5 min",
    image: "/images/blog/enviar-planta-electrica-cuba.webp",
    imageAlt:
      "Planta eléctrica portátil junto a su caja en un almacén de envíos",
    paragraphs: [
      "Las plantas eléctricas están entre los equipos más pedidos para Cuba. En CT Envios se cotizan como [electrodomésticos](/envio-electrodomesticos-cuba): antes de empacar, confirma por WhatsApp la marca, los watts y si el modelo se puede transportar por vía marítima, porque no todos los equipos ni todas las baterías se aceptan igual.",
      "Desde el Black Friday hasta Año Nuevo, los artículos duraderos — electrodomésticos, piezas y muebles — salen a $1.45/lb todos los días, con mínimo de 15 lb (antes $1.99/lb). Los equipos grandes o voluminosos se cotizan uno a uno por peso y volumen, así que la foto y las medidas ayudan a darte un precio cerrado.",
      "Empaca la planta en su caja original si la tienes, protegida por los cuatro lados y sin combustible. Retira o asegura cualquier pieza suelta, protege el panel de controles y declara el equipo con nombre concreto, marca y potencia. Evita descripciones genéricas: una declaración clara reduce revisiones en aduana.",
      "No des por hecho un tiempo de entrega fijo. El envío va por vía marítima y el estimado depende de la provincia de destino, la aduana y si el equipo requiere manejo especial. Al cotizar te damos el estimado para tu destino, no un promedio genérico.",
      "Cuando el paquete entra en agencia en Hialeah Gardens recibes tu número de orden o HBL. Con ese número sigues el envío en ctenvios.com/tracking: recibido, en tránsito, en aduana en Cuba, en reparto y entregado en la puerta del destinatario.",
      "Antes de comprar la planta, escríbenos por WhatsApp con el enlace o la foto del modelo. Confirmarlo en Miami es más barato y más rápido que resolver una retención en aduana en Cuba.",
    ],
  },
  {
    slug: "cambios-aduana-cuba-2026-importaciones-viajeros-aranceles",
    title: "Aduana de Cuba: nuevos aranceles e importaciones para viajeros en 2026",
    description:
      "Desde el 12 de octubre de 2026 el exceso sobre los límites no comerciales ya no se decomisa automático: se puede formalizar como importación comercial pagando aranceles progresivos en USD. Qué cambió y qué sigue igual.",
    publishedAt: "2026-10-23",
    readTime: "6 min",
    image: "/images/blog/aduana-cuba-2026.webp",
    imageAlt:
      "Terminal portuaria con contenedores al amanecer en el Caribe",
    paragraphs: [
      "La Aduana de Cuba actualizó las reglas para las importaciones de las personas naturales. Las nuevas disposiciones se publicaron en la Edición Ordinaria No. 83 de la Gaceta Oficial e incluyen el Decreto-Ley 132/2026, la Resolución 197/2026 del Ministerio de Finanzas y Precios y la Resolución 340/2026 de la Aduana General de la República. Entraron en vigor el 12 de octubre de 2026 y cambian, sobre todo, lo que ocurre cuando un viajero o un envío supera los límites de la importación no comercial.",
      "El cambio principal es una alternativa al decomiso. Hasta ahora, lo que excedía los límites vigentes (1 000 USD para pasajeros y 500 USD para envíos) normalmente se perdía. Con la nueva norma, cuando la Aduana determine que hay excesos o que las mercancías tienen carácter comercial, el titular puede optar por formalizar esa parte como importación comercial mediante un nuevo despacho, pagando los aranceles y servicios correspondientes en dólares estadounidenses (USD). Esto se hace por la vía no comercial y no constituye una actividad de comercio exterior.",
      "Así funciona en la práctica: primero la Aduana despacha los artículos que sí caben como importación no comercial, dentro de los límites y cantidades permitidos. El resto puede pasar al nuevo procedimiento comercial si el titular lo acepta y paga. También existe la opción de solicitar el reembarque de las mercancías. Si la persona no formaliza la importación ni pide el reembarque, se aplica la medida administrativa que corresponda. Ojo: el decomiso se mantiene para productos de importación prohibida, declaración fraudulenta y los demás casos previstos en la ley.",
      "Los aranceles para viajeros en este despacho comercial son progresivos, según el valor de las mercancías: 15 % hasta 2 000 USD; 20 % sobre el exceso de esa cifra hasta 4 000 USD; 25 % entre 4 000 y 6 000 USD; y 30 % sobre lo que supere los 6 000 USD. Para las mercancías importadas mediante envíos, el arancel es fijo: 30 %. Un ejemplo simple: un exceso valorado en 3 000 USD pagaría 300 USD por el primer tramo (15 % de 2 000) más 200 USD por el segundo (20 % de 1 000), en total 500 USD de arancel, más el servicio aduanero.",
      "El pago se hace en USD con tarjetas nacionales o internacionales. El efectivo solo se acepta en los aeropuertos y a través de las entidades habilitadas para ello. Además del arancel hay tarifas máximas por los servicios aduaneros: comienzan en 2 USD para envíos de hasta 200 USD y llegan hasta 50 USD cuando el valor de las mercancías supera los 6 000 USD. Estas importaciones comerciales pagan aunque la misma mercancía tenga algún beneficio fiscal en otro régimen: las exenciones anteriores no aplican en este despacho.",
      "Lo que no cambia es igual de importante. El régimen de importación no comercial sigue como estaba: los equipajes y envíos personales dentro de sus límites mantienen su tratamiento y sus pagos en pesos cubanos, y no hay una obligación general de pagar en dólares por viajar a Cuba. También sigue vigente el beneficio para alimentos, aseo, medicamentos e insumos médicos en el equipaje acompañado, presentados en bultos separados del resto: las normas de octubre no modifican ese régimen, que se rige por sus propias resoluciones.",
      "La Resolución 340/2026 fija además los valores de referencia y las reglas para determinar el carácter comercial, con cantidades máximas para artículos como los teléfonos celulares o inteligentes (hasta cinco unidades) y los equipos de cómputo (hasta tres, independientemente del tipo). Como novedad, permite importar por única vez un auto o auto rural totalmente eléctrico por equipaje no acompañado o envío, exonerado del impuesto aduanero si viene con su estación de carga alimentada por energía renovable, aunque se paga el servicio correspondiente. Y advierte que repetir importaciones de las mismas mercancías puede llevar a que la Aduana limite por un período el derecho a importar.",
      "Para quien envía paquetes a Cuba desde Miami la lección es clara: el exceso ya no es automáticamente una pérdida, pero puede salir caro si se clasifica como comercial, porque en envíos se paga el 30 % en USD. Declara cada artículo con nombre concreto y cantidades razonables para uso familiar, separa [alimentos, aseo y medicinas](/envio-alimentos-cuba) del resto, y evita mezclar muchas unidades idénticas. Antes de cerrar tu caja o de viajar, confirma tu caso por WhatsApp con CT Envios: revisamos contenido, cantidades y la vía que más te conviene según las reglas vigentes.",
    ],
  },
  {
    slug: "enviar-barato-a-cuba-en-halloween",
    title: "Cómo enviar barato a Cuba en Halloween (y con quién)",
    description:
      "Guía de Halloween para enviar a Cuba sin asustar tu bolsillo: $0.99/lb de martes a jueves, cajas fijas desde $30 y la EcoFlow a $560 puesta en Cuba, con CT Envios en Hialeah Gardens.",
    publishedAt: "2026-10-27",
    readTime: "4 min",
    image: "/images/blog/halloween-enviar-barato-cuba.webp",
    imageAlt:
      "Súper oferta de Halloween de CT Envios: $0.99 por libra martes, miércoles y jueves en alimentos, aseo, medicina, ropa y calzado, mínimo 15 lb, precio regular $1.99",
    paragraphs: [
      "Llega Halloween y entre disfraces y calabazas hay un susto que nadie quiere: el precio de enviar un paquete a Cuba. La buena noticia es que enviar barato no depende de la temporada, depende del día en que traes tu caja y de con quién la envías. En CT Envios, en Hialeah Gardens, la semana de Halloween se envía desde $0.99/lb.",
      "La oferta fuerte de la semana: martes, miércoles y jueves los alimentos, el aseo, las medicinas, la ropa y el calzado salen a $0.99/lb, con mínimo de 15 lb. Es la mitad del precio regular de $1.99/lb. Si tu familia necesita comida, medicina, productos de aseo, ropa o zapatos, esos tres días son el momento de traer el paquete.",
      "¿No puedes entre semana? El sábado y el domingo la tarifa de fin de semana es $1.45/lb para todos los productos, de 10:00 AM a 4:00 PM. Y los lunes y viernes los artículos duraderos tienen su propia oferta: $1.64/lb para electrodomésticos, piezas y muebles.",
      "Si no quieres calcular libras, usa una caja fija y paga un solo precio: 12×12×12 por $30, 15×15×15 por $60 o 16×16×16 por $65. En las cajas fijas solo va alimentos, aseo, ropa y medicinas, con entrega en la puerta y número de tracking incluido.",
      "El regalo de Halloween que de verdad resuelve en Cuba es la energía: la EcoFlow Delta 3 Classic está en $560 puesta en Cuba, con disponibilidad limitada. Es la planta que se está llevando todo el mundo para los apagones: 1024 Wh, carga rápida y sin ruido ni gasolina. Se reserva por WhatsApp.",
      "Tres trucos para que el total baje más: junta todo en un solo envío hasta pasar el mínimo de 15 lb en vez de mandar paquetes chicos por separado; declara cada artículo con su nombre concreto (nada de “misceláneas”), porque una declaración clara evita revisiones y demoras en aduana; y separa en un bulto aparte los alimentos, el aseo y las medicinas.",
      "¿Y con quién enviar? Busca tres cosas: precio publicado sin letra pequeña, [tracking real](/blog/como-rastrear-un-envio-a-cuba) y entrega puerta a puerta. CT Envios tiene 4.8 estrellas y 128 reseñas en Google, publica todas sus tarifas en ctenvios.com y cada envío se sigue en ctenvios.com/tracking con el número de orden o el HBL, sin registrarse.",
      "Estamos en 10230 NW 80th Ave, Hialeah Gardens, FL 33016. Abrimos de lunes a viernes de 9:00 AM a 6:00 PM y sábado y domingo de 10:00 AM a 4:00 PM. Escríbenos por WhatsApp al (754) 277-8810 con la lista o la foto de tu paquete y te cotizamos hoy mismo. Que este Halloween el único susto sea el de los disfraces.",
    ],
  },
  {
    slug: "enviar-ropa-calzado-cuba-desde-miami",
    title: "Enviar ropa y calzado a Cuba desde Miami: cómo empacar y cuánto cuesta",
    description:
      "Ropa y calzado a Cuba desde $0.99/lb todo diciembre (mínimo 15 lb) con CT Envios: qué empacar, cómo declarar cada prenda y cuándo conviene caja fija o libra.",
    publishedAt: "2026-11-01",
    readTime: "5 min",
    image: "/images/blog/enviar-ropa-calzado-cuba.webp",
    imageAlt:
      "Empacando ropa doblada y zapatos en una caja para enviar a Cuba",
    cta: {
      whatsappText:
        "Hola, quiero cotizar un envío de ropa y calzado a Cuba. ¿Me confirman tarifa y qué conviene, libra o caja?",
      label: "Cotizar ropa y calzado",
      secondaryHref: "/cajas-envios-cuba",
      secondaryLabel: "Ver cajas fijas",
    },
    paragraphs: [
      "La ropa y el calzado están entre lo más enviado a Cuba desde Miami, y desde la oferta vigente también están entre lo más barato de enviar: desde el Black Friday hasta Año Nuevo salen a $0.99/lb todos los días, con mínimo de 15 lb, dentro de la misma categoría que los alimentos, el aseo y la medicina. Los artículos duraderos salen a $1.45/lb, y antes el precio regular era $1.99/lb.",
      "Si tu envío es solo ropa, también puedes usar una caja fija y pagar un precio cerrado: 12×12×12 por $30, 15×15×15 por $60 o 16×16×16 por $65. Las cajas fijas admiten alimentos, aseo, ropa y medicinas. El calzado, en cambio, se cotiza por libra: antes de mezclar zapatos en una caja fija, confírmalo por WhatsApp para que te digan la vía que más te conviene.",
      "Empaca la ropa doblada y en bolsas dentro de la caja, separada por persona o por tipo si mandas para varias personas. Los zapatos van en pares, con las suelas enfrentadas o en bolsas, para que no manchen la ropa. Si mandas ropa blanca o delicada, una bolsa aparte evita que llegue con marcas de otros artículos.",
      "Declara cada cosa con su nombre concreto: “camisetas de hombre”, “zapatos deportivos talla 42”, “ropa de niña”. Evita la palabra “misceláneas”: una declaración clara reduce revisiones en aduana y hace más fácil cualquier reclamación. Toma fotos del contenido y de la caja cerrada antes de entregarla.",
      "Junta todo en un solo envío hasta pasar el mínimo de 15 lb en vez de mandar paquetes chicos por separado: el mínimo se cobra igual aunque la caja pese menos. Y cotiza el día que vas a enviar: en diciembre la tarifa de $0.99/lb aplica todos los días; cuando termine el período, vuelve la rotación semanal publicada en la web.",
      "No hay un plazo fijo para todos los destinos: el envío va por vía marítima y el estimado depende de la provincia y de aduana. Al cotizar por WhatsApp te damos el estimado para tu destino. Estamos en 10230 NW 80th Ave, Hialeah Gardens, de lunes a viernes de 9:00 AM a 6:00 PM y sábado y domingo de 10:00 AM a 4:00 PM, o escríbenos al (754) 277-8810 con la lista o la foto de tu paquete.",
    ],
  },
  {
    slug: "enviar-paquetes-a-cuba-por-provincia",
    title: "Enviar paquetes a Cuba por provincia: La Habana, Santiago, Holguín y el resto de la isla",
    description:
      "CT Envios entrega puerta a puerta en toda Cuba desde Hialeah Gardens. Qué cambia según la provincia de destino, qué datos pedir al destinatario y cómo pedir un estimado real.",
    publishedAt: "2026-11-01",
    readTime: "5 min",
    image: "/images/blog/enviar-paquetes-por-provincia.webp",
    imageAlt:
      "Mapa de Cuba con puntos de entrega en varias provincias",
    cta: {
      whatsappText:
        "Hola, quiero cotizar un envío a Cuba. Mi destinatario está en otra provincia y quiero el estimado para ese destino.",
      label: "Cotizar por provincia",
      secondaryHref: "/blog/cuanto-demora-envio-maritimo-cuba",
      secondaryLabel: "Cuánto demora el marítimo",
    },
    paragraphs: [
      "Un envío a Cuba no tiene un único plazo ni un único recorrido: la provincia del destinatario cambia la ruta, el reparto y el estimado. CT Envios entrega puerta a puerta en toda Cuba desde Hialeah Gardens, pero al cotizar siempre pide el estimado para tu provincia, no un promedio genérico. Oriente y occidente no se mueven igual, y un paquete para Santiago de Cuba o Holguín no sigue el mismo reparto que uno para La Habana.",
      "Lo primero que define tu envío es el destino exacto: provincia, municipio y dirección completa del destinatario, con un teléfono de contacto en Cuba. Los datos incompletos o con errores son una de las causas más comunes de demora en la entrega, así que confirma la dirección con tu familia antes de cerrar la caja.",
      "El segundo factor es el contenido. Las tarifas publicadas aplican igual en toda la isla: desde el Black Friday hasta Año Nuevo, $0.99/lb para alimentos, aseo, medicina, ropa y calzado (mínimo 15 lb) y $1.45/lb para artículos duraderos, todos los días; y [cajas fijas](/cajas-envios-cuba) desde $30 para alimentos, aseo, ropa y medicinas. Lo que cambia por provincia no es la tarifa, es el tiempo de reparto y de aduana.",
      "El tercer factor es la declaración. Declara cada artículo con su nombre concreto y separa en un bulto aparte [los alimentos, el aseo y las medicinas](/envio-alimentos-cuba). Una declaración clara reduce revisiones en aduana, y eso se nota más en los destinos con reparto más largo, donde cada revisión extra pesa más en el total.",
      "Cuando el paquete entra en agencia recibes tu número de orden o HBL. Con ese número sigues el envío en ctenvios.com/tracking: recibido en Hialeah, en tránsito, en aduana en Cuba, en reparto y entregado en la puerta del destinatario. Si una etapa se queda quieta varios días, escribe por WhatsApp con el número y el nombre del destinatario.",
      "Antes de empacar, escríbenos por WhatsApp al (754) 277-8810 con la provincia y el municipio de destino, la lista del paquete y si vas por libra o por caja fija. Te devolvemos tarifa, estimado para ese destino y la vía que más te conviene. Atendemos en 10230 NW 80th Ave, Hialeah Gardens, de lunes a viernes de 9:00 AM a 6:00 PM y sábado y domingo de 10:00 AM a 4:00 PM.",
    ],
  },
  {
    slug: "enviar-paquetes-cuba-diciembre-navidad",
    title:
      "Enviar paquetes a Cuba en diciembre: qué mandar para Navidad y cuánto cuesta",
    description:
      "Diciembre es el mes de enviar a Cuba: desde el Black Friday hasta Año Nuevo, $0.99/lb para alimentos, aseo, medicinas, ropa y calzado y $1.45/lb para artículos duraderos, todos los días, con cajas fijas desde $30.",
    publishedAt: "2026-12-01",
    readTime: "5 min",
    cta: {
      whatsappText:
        "Hola, quiero cotizar un envío a Cuba para diciembre. ¿Me confirman tarifa y estimado para mi destino?",
      label: "Cotizar envío de diciembre",
      secondaryHref: "/cajas-envios-cuba",
      secondaryLabel: "Ver cajas fijas",
    },
    paragraphs: [
      "Diciembre es el mes en que más paquetes salen de Miami para Cuba: Navidad y Año Nuevo se celebran en familia, y la caja que llega a tiempo es parte de la fiesta. En CT Envios, en Hialeah Gardens, diciembre tiene sus propios precios: desde el Black Friday hasta Año Nuevo, los precios regulares del período aplican todos los días, sin tener que esperar a un día de la semana.",
      "La tarifa del período es clara: $0.99/lb para alimentos, aseo, medicina, ropa y calzado, y $1.45/lb para artículos duraderos, todos los días, con mínimo de 15 lb en tarifas por libra. Antes $1.99/lb. Cuando termine el período, vuelve la rotación semanal publicada en ctenvios.com. Los detalles y ejemplos están en [cuánto cuesta enviar a Cuba desde Miami](/blog/cuanto-cuesta-enviar-a-cuba-desde-miami).",
      "Lo que más se manda para Navidad cabe en esa primera categoría: alimentos no perecederos, productos de aseo, medicinas permitidas, ropa y calzado para la familia. Si tu envío es solo de esa categoría, también puedes usar una [caja fija](/cajas-envios-cuba) y pagar un precio cerrado: 12×12×12 por $30, 15×15×15 por $60 o 16×16×16 por $65, con entrega puerta a puerta y tracking incluido. Las [medicinas](/envio-medicamentos-cuba) van en la misma tarifa de $0.99/lb y también se admiten en caja fija: confirma tu lista por WhatsApp antes de empacar, porque solo se envían medicinas permitidas.",
      "Para los duraderos — electrodomésticos, piezas y muebles — la tarifa del período es $1.45/lb todos los días. Si el regalo es energía para los apagones, la EcoFlow Delta 3 Classic está en $560 puesta en Cuba, con disponibilidad limitada y reserva por WhatsApp. Antes de comprar cualquier equipo, confirma por WhatsApp la marca, los watts y si el modelo se puede transportar por vía marítima: no todos los equipos ni todas las baterías se aceptan igual.",
      "No hay un plazo fijo para todos los destinos: el envío va por vía marítima y el estimado depende de la provincia, de aduana y del tipo de carga, así que mientras antes traigas tu paquete, más margen tienes. Al cotizar por WhatsApp te damos el estimado para tu destino, no un promedio genérico. Lo que cambia según la provincia está explicado en [enviar paquetes a Cuba por provincia](/blog/enviar-paquetes-a-cuba-por-provincia).",
      "Cierra la caja con los datos correctos: provincia, municipio y dirección completa del destinatario, con un teléfono de contacto en Cuba. Declara cada artículo con su nombre concreto, nada de “misceláneas”, y separa en un bulto aparte los alimentos, el aseo y las medicinas. Lo que no se puede enviar está en [artículos prohibidos en envíos a Cuba](/blog/articulos-prohibidos-cuba).",
      "Cuando el paquete entra en agencia recibes tu número de orden o HBL. Con ese número sigues el envío en ctenvios.com/tracking: recibido, en tránsito, en aduana en Cuba, en reparto y entregado en la puerta del destinatario. Estamos en 10230 NW 80th Ave, Hialeah Gardens, de lunes a viernes de 9:00 AM a 6:00 PM y sábado y domingo de 10:00 AM a 4:00 PM, o escríbenos al (754) 277-8810 con la lista o la foto de tu paquete.",
    ],
  },
  {
    slug: "como-empacar-caja-enviar-cuba",
    title:
      "Cómo empacar una caja para enviar a Cuba desde Miami: guía paso a paso",
    description:
      "Empacar bien una caja para Cuba evita roturas, revisiones y demoras: qué caja usar, cómo proteger cada cosa, cómo declarar el contenido y cuándo conviene caja fija o por libra.",
    publishedAt: "2026-12-01",
    readTime: "5 min",
    cta: {
      whatsappText:
        "Hola, quiero cotizar un envío a Cuba. Tengo la caja lista, ¿me confirman tarifa y qué necesita el destinatario?",
      label: "Cotizar mi caja",
      secondaryHref: "/blog/que-se-puede-enviar-a-cuba-2026",
      secondaryLabel: "Qué se puede enviar",
    },
    paragraphs: [
      "El empaque decide dos cosas: que todo llegue entero y que la aduana no retenga tu caja para una revisión larga. Una caja bien armada, bien declarada y con los datos correctos se mueve más rápido en cada etapa, del almacén en Hialeah Gardens a la puerta del destinatario en Cuba.",
      "Primero elige la caja. Si tu envío es solo alimentos, aseo, ropa o medicinas, puedes usar una [caja fija](/cajas-envios-cuba) y pagar un precio cerrado: 12×12×12 por $30, 15×15×15 por $60 o 16×16×16 por $65. Si vas por libra, usa una caja resistente, sin roturas ni humedad, del tamaño justo para el contenido: una caja demasiado grande se aplasta, y una demasiado chica se abre por los lados.",
      "Empaca de abajo hacia arriba: lo pesado abajo, lo liviano arriba, y rellena cada hueco para que nada se mueva en el viaje por barco. Los frascos y líquidos van en bolsas cerradas, apartados de la ropa; la ropa va doblada y en bolsas, separada por persona si mandas para varias. Las medicinas, en un bulto aparte de los alimentos y el aseo: así se revisan más fácil y no se mezclan olores ni líquidos. Antes de cerrar, toma fotos del contenido y de la caja cerrada.",
      "Declara cada artículo con su nombre concreto: “arroz”, “jabón de baño”, “camisetas de hombre”, “pastillas para la presión”. Evita la palabra “misceláneas”: una declaración clara reduce revisiones en aduana y hace más fácil cualquier reclamación. Si dudas con un artículo, revisa [qué se puede enviar a Cuba en 2026](/blog/que-se-puede-enviar-a-cuba-2026) y [artículos prohibidos en envíos a Cuba](/blog/articulos-prohibidos-cuba), y manda foto del artículo por WhatsApp antes de empacar.",
      "El peso también es parte del empaque: en tarifas por libra el mínimo es 15 lb, y se cobra igual aunque la caja pese menos, así que junta todo en un solo envío hasta pasar el mínimo en vez de mandar paquetes chicos por separado. Desde el Black Friday hasta Año Nuevo, $0.99/lb para alimentos, aseo, medicina, ropa y calzado y $1.45/lb para artículos duraderos, todos los días (antes $1.99/lb). Los ejemplos están en [cuánto cuesta enviar a Cuba desde Miami](/blog/cuanto-cuesta-enviar-a-cuba-desde-miami).",
      "Lleva la caja a 10230 NW 80th Ave, Hialeah Gardens, o ármala con nosotros en la agencia. Al facturar recibes tu número de orden o HBL, y con ese número sigues el envío en ctenvios.com/tracking, como se explica en [cómo rastrear un envío a Cuba](/blog/como-rastrear-un-envio-a-cuba). Atendemos de lunes a viernes de 9:00 AM a 6:00 PM y sábado y domingo de 10:00 AM a 4:00 PM, o escríbenos al (754) 277-8810 con la lista o la foto de tu paquete.",
    ],
  },
];

export function getServicePage(slug: string): ServicePageContent | undefined {
  return servicePages.find((page) => page.slug === slug);
}

export function getBlogPost(slug: string): BlogPostContent | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function serviceWhatsAppUrl(text: string): string {
  return `${site.whatsappUrl}?text=${encodeURIComponent(text)}`;
}

export interface SeoHubLink {
  label: string;
  href: string;
  support: string;
}

export const seoHubLinks: SeoHubLink[] = [
  {
    label: "Agencia en Miami",
    href: "/envios-cuba-miami",
    support: "Hialeah Gardens, cotización y entrega en puerta.",
  },
  {
    label: "Envíos marítimos",
    href: "/envios-maritimos-cuba",
    support: "Mejor precio por libra y tracking hasta Cuba.",
  },
  {
    label: "Enviar alimentos",
    href: "/envio-alimentos-cuba",
    support: "Desde $0.99/lb todos los días. Alimentos, aseo, medicina, ropa y calzado.",
  },
  {
    label: "Electrodomésticos",
    href: "/envio-electrodomesticos-cuba",
    support: "$1.45/lb todos los días. Artículos duraderos.",
  },
  {
    label: "Cajas fijas",
    href: "/cajas-envios-cuba",
    support: "12×12 $30, 15×15 $60 y 16×16 $65. Sin calcular libras.",
  },
  {
    label: "Blog",
    href: "/blog",
    support: "Guías de aduana, empaque y cómo rastrear.",
  },
];
