/* ============================================================
   FOCUS — Content & i18n dictionary
   All copy for the site, co-located ES/EN so translations stay
   in sync. Structural, language-independent data (accent colors,
   image sources, ordinals) lives here too, next to the strings
   it belongs with. Voice: Spanish (Río de la Plata), short and
   aphoristic, no exclamation marks, no em dashes. The English is
   written for a native reader, not translated word for word: the
   same idea at the same length, US spelling, the same rules.
   ============================================================ */

export type Lang = 'es' | 'en';

/** A value that exists in both languages. */
export type Localized<T = string> = Record<Lang, T>;

/** Brand accent used to tint a piece. */
export type Accent = 'magenta' | 'blue' | 'green';

/**
 * The same accents, but safe to set small text in on ink. Only blue differs:
 * #0033FF against #0A0A0B is 2.47:1, well under AA, so text uses a lighter
 * variant. Magenta and green already clear it on their own.
 */
export const ACCENT_TEXT: Record<Accent, string> = {
  magenta: 'var(--focus-magenta)',
  blue: 'var(--focus-blue-text)',
  green: 'var(--focus-green)',
};

export interface NavLink {
  href: string;
  label: Localized;
}

/**
 * Stable key for a service. The ordinals in SERVICES are display order and can
 * be reshuffled at any time; these cannot. That is what lets a case name the
 * work it got without either side going stale.
 */
export type ServiceId =
  | 'identidad'
  | 'direccion-de-arte'
  | 'social-media'
  | 'audiovisual'
  | 'automatizaciones-ia'
  | 'web'
  | 'editorial-packaging';

export interface ServiceRow {
  id: ServiceId;
  n: string;
  /** Kept for when the image hover comes back; the rows currently
      show the animated circuit panel instead. */
  img: string;
  title: Localized;
  detail: Localized;
  scope: Localized;
}

/**
 * One case in the Casos gallery. Everything a card shows lives in here, so
 * adding a client is appending one object to WORKS: the ordinal on the card,
 * the NN / NN counter, the progress bar and the JSON-LD all follow from the
 * length and order of the list.
 */
export interface WorkCard {
  /** Stable key, never shown. Used as the React key so reordering is safe. */
  id: string;
  /** The client as it should read on the card: the @handle, or the brand. */
  client: string;
  /** Rubro of the client, shown above the name. */
  category: Localized;
  /**
   * What FOCUS did, by id rather than free text. The labels are read off
   * SERVICES, so a service cannot end up named two different ways in two
   * sections, and both languages arrive without being written twice.
   */
  services: ServiceId[];
  /** Optional line under the tags — only where there is more to say than the
      tags already say. Leave it out and the card simply does not show one. */
  desc?: Localized;
  /** Short availability state shown beside the client's category. */
  status?: Localized;
  /** Longer status note shown inside the case detail overlay. */
  notice?: Localized;
  /** Optional editorial detail. Every card already inherits the shared case
      layout; adding this data progressively fills its challenge, solution,
      dates and destinations without changing component code or styling. */
  caseStudy?: {
    /** The most important, plain-language description of FOCUS's scope. */
    service: Localized;
    /** The situation the work had to improve, without claiming unverified results. */
    challenge?: Localized;
    /** What FOCUS actually delivered. */
    solution?: Localized;
    /** Human-readable dates/status. Unknown dates stay explicit rather than invented. */
    period?: Localized;
    /** One or more real destinations, rendered as separate calls to action. */
    links?: Array<{
      label: Localized;
      href: string;
    }>;
  };
  /** Card artwork: the client's mark on its own background, 4:5. */
  img: string;
  /**
   * The film the card fades into once it rests in the centre: the work
   * itself, moving. 4:5 like the artwork, and it opens and closes on that
   * same artwork, so the fade has no seam. Built in `casos-video/`. Leave it
   * out and the card simply stays on its logo.
   */
  video?: string;
  /** Where the card points: the account's reels, or the live site. */
  href: string;
  /** Brand accent tinting the rubro. */
  accent: Accent;
}

export const NAV_LINKS: NavLink[] = [
  { href: '#trabajo', label: { es: 'Casos', en: 'Work' } },
  { href: '#servicios', label: { es: 'Servicios', en: 'Services' } },
  { href: '#nosotros', label: { es: 'Sobre nosotros', en: 'About' } },
];

/** Marquee words: the disciplines, named the way each language names them. */
export const TICKER_ITEMS: Localized[] = [
  { es: 'Identidad de marca', en: 'Brand identity' },
  { es: 'Gestión de redes sociales', en: 'Social media management' },
  { es: 'Páginas web', en: 'Websites' },
  { es: 'Automatizaciones con IA', en: 'AI automations' },
  { es: 'Edición de video', en: 'Video editing' },
  { es: 'Campañas publicitarias', en: 'Advertising campaigns' },
  { es: 'Editorial y packaging', en: 'Editorial & packaging' },
];

export const SERVICES: ServiceRow[] = [
  {
    id: 'identidad',
    n: '01',
    img: '/assets/img-01.jpg',
    title: { es: 'Identidad de marca', en: 'Brand identity' },
    detail: {
      es: 'Nombre, logo, colores y tipografías.',
      en: 'Naming, logo, colors and typography.',
    },
    scope: {
      es: 'Diseñamos el logo y sus variantes, elegimos la paleta y las tipografías y armamos una guía de uso. Si la marca todavía no tiene nombre, también lo desarrollamos.',
      en: 'We design the logo and its variants, select colors and typefaces, and create a guide for using them. We can also develop a name for a new brand.',
    },
  },
  {
    id: 'social-media',
    n: '02',
    img: '/assets/img-03.jpg',
    title: { es: 'Gestión de redes sociales', en: 'Social media management' },
    detail: {
      es: 'Calendario, publicaciones y mensajes.',
      en: 'Content calendar, posts and messages.',
    },
    scope: {
      es: 'Definimos a quién hablarle y qué contar. Planificamos el mes, creamos reels, carruseles e historias y coordinamos la publicación. También podemos responder consultas y revisar los resultados con vos.',
      en: 'We define your audience, plan the month, create reels, carousels and stories, and coordinate publishing. We can also handle inquiries and review performance with you.',
    },
  },
  {
    id: 'web',
    n: '03',
    img: '/assets/img-06.jpg',
    title: { es: 'Páginas web', en: 'Websites' },
    detail: {
      es: 'Diseño, desarrollo y mantenimiento.',
      en: 'Design, development and maintenance.',
    },
    scope: {
      es: 'Ordenamos el contenido y diseñamos cada pantalla para compu y celular. Desarrollamos el sitio, probamos los enlaces y lo publicamos. Después podemos mantenerlo actualizado.',
      en: 'We organize your content, design for desktop and mobile, develop the site, test its links and launch it. We can also keep it up to date.',
    },
  },
  {
    id: 'automatizaciones-ia',
    n: '04',
    img: '/assets/img-05.jpg',
    title: { es: 'Automatizaciones con IA', en: 'AI automations' },
    detail: {
      es: 'Consultas, respuestas y carga de datos.',
      en: 'Inquiry handling, replies and data entry.',
    },
    scope: {
      es: 'Conectamos las herramientas que ya usás. Por ejemplo, cuando llega una consulta, el sistema puede clasificarla, guardar los datos y preparar una respuesta para que tu equipo la revise.',
      en: 'We connect the tools you already use. For example, when an inquiry comes in, the system can categorize it, log the details and draft a reply for your team to review.',
    },
  },
  {
    id: 'audiovisual',
    n: '05',
    img: '/assets/img-04.jpg',
    title: { es: 'Edición de video', en: 'Video editing' },
    detail: {
      es: 'Reels, videos de YouTube y animaciones.',
      en: 'Reels, YouTube videos and motion graphics.',
    },
    scope: {
      es: 'Seleccionamos las mejores tomas, ajustamos el ritmo, el color y el sonido, y sumamos subtítulos o gráficos animados. De un video largo también podemos sacar clips verticales para redes.',
      en: 'We select footage, refine pacing, color and sound, and add captions or motion graphics. We can also cut long videos into vertical clips for social media.',
    },
  },
  {
    id: 'direccion-de-arte',
    n: '06',
    img: '/assets/img-02.jpg',
    title: { es: 'Campañas publicitarias', en: 'Advertising campaigns' },
    detail: {
      es: 'Concepto, guiones y anuncios.',
      en: 'Creative concepts, scripts and ads.',
    },
    scope: {
      es: 'Definimos el mensaje de la campaña, escribimos los guiones y producimos las piezas. Adaptamos una misma idea a distintos formatos, como un anuncio en video, una historia y un carrusel.',
      en: 'We develop the campaign message, write scripts and produce the creative. One idea can become a video ad, a story and a carousel.',
    },
  },
  {
    id: 'editorial-packaging',
    n: '07',
    img: '/assets/img-01.jpg',
    title: { es: 'Editorial y packaging', en: 'Editorial & packaging' },
    detail: {
      es: 'Revistas, catálogos, etiquetas y envases.',
      en: 'Magazines, catalogs, labels and packaging.',
    },
    scope: {
      es: 'Para publicaciones, organizamos textos e imágenes y diseñamos la tapa y las páginas interiores. Para productos, diseñamos etiquetas y envases. Preparamos los archivos para imprenta.',
      en: 'For publications, we organize text and images and design the cover and inside pages. For products, we design labels and packaging. We prepare print-ready files.',
    },
  },
];

/**
 * Services by id, so a case can name its work without repeating the labels.
 * The cast is the one TypeScript cannot avoid: Object.fromEntries widens the
 * keys to string, and the union above is exactly the set SERVICES covers.
 */
export const SERVICE_BY_ID = Object.fromEntries(
  SERVICES.map((s) => [s.id, s] as const),
) as Record<ServiceId, ServiceRow>;

/** Card labels describe the singular delivery made for one client. Only
    services whose gallery wording differs from the catalogue need an entry. */
export const CASE_SERVICE_TITLE: Partial<Record<ServiceId, Localized>> = {
  web: { es: 'Página web', en: 'Website' },
};

/* Real cases. Each card carries the client's logo and links to where the work
   can be seen: their Instagram, or the live site when the job was the site.
   The artwork in `/assets/clients/*-card.jpg` is the logo's own background
   colour flooded across the 4:5 card, so the mark fills it without being
   cropped. For the Instagram cases the mark is the avatar with Instagram's
   gray frame removed; for the sites, the logo file the site itself serves.

   The order here is the order on the page: the sites first, then the rest,
   led by social media. A client with two separate jobs gets one card per job,
   each linking to where that job can be seen, which is why Top Láser appears
   twice.

   To add a case: add one object where it belongs in that order. `services`
   are ids from SERVICES; the counter comes from the position in this list.
   `video` is the film the card fades into at rest (see casos-video/PLAN.md). The accents cycle magenta, blue, green down the list,
   so no two neighbours share one. */
export const WORKS: WorkCard[] = [
  /* The sites. */
  {
    id: 'ader-studio',
    client: 'Ader Studio',
    category: { es: 'Arquitectura', en: 'Architecture' },
    services: ['web'],
    desc: {
      es: 'Diseñamos una web para recorrer los proyectos de arquitectura del estudio desde la compu o el celular.',
      en: 'We designed a website to explore the studio’s architectural projects on desktop and mobile.',
    },
    img: '/assets/clients/ader-studio-card.jpg',
    video: '/assets/cases/ader-studio.mp4',
    href: 'https://ader-studio.vercel.app',
    accent: 'magenta',
  },
  {
    id: 'oushy',
    client: 'OUSHY Studio',
    category: { es: 'Estudio creativo', en: 'Creative studio' },
    services: ['web'],
    desc: {
      es: 'Organizamos los servicios y proyectos de OUSHY en una web que presenta el trabajo del estudio.',
      en: 'We brought OUSHY’s services and projects together in a website showcasing the studio’s work.',
    },
    img: '/assets/clients/oushy-card.jpg',
    video: '/assets/cases/oushy.mp4',
    href: 'https://oushy-web.vercel.app',
    accent: 'blue',
  },
  {
    id: 'top-laser-web',
    client: 'Top Láser',
    category: { es: 'Imprenta', en: 'Print shop' },
    services: ['web'],
    caseStudy: {
      service: {
        es: 'Web + armado de Instagram',
        en: 'Website + Instagram setup',
      },
      challenge: {
        es: 'Ordenar una oferta amplia y presentarla con claridad en los canales digitales de la imprenta.',
        en: 'Organize a broad offer and present it clearly across the print shop’s digital channels.',
      },
      solution: {
        es: 'Diseñamos una web que reúne servicios, trabajos y contacto, y preparamos el perfil de Instagram para presentar la marca con coherencia.',
        en: 'We designed a website that brings services, work and contact together, then set up Instagram to present the brand consistently.',
      },
      period: {
        es: 'Proyecto finalizado · 2026',
        en: 'Completed project · 2026',
      },
      links: [
        {
          label: { es: 'Ver página web', en: 'View website' },
          href: 'https://toplaserimprenta.com',
        },
        {
          label: { es: 'Ver Instagram', en: 'View Instagram' },
          href: 'https://www.instagram.com/toplaserimprenta',
        },
      ],
    },
    img: '/assets/clients/toplaser-web-card.jpg',
    video: '/assets/cases/top-laser-web.mp4',
    href: 'https://toplaserimprenta.com',
    accent: 'green',
  },
  /* Everything else, social media first. */
  {
    id: 'lyh',
    client: 'LyH Accesorios',
    category: { es: 'Mayorista de accesorios', en: 'Wholesale accessories' },
    services: ['social-media'],
    caseStudy: {
      service: {
        es: 'Gestión de redes sociales y producción de reels',
        en: 'Social media management and reel production',
      },
      challenge: {
        es: 'Mostrar el surtido de LyH y cómo comprar por mayor sin viajar a Once.',
        en: 'Show retailers the LyH range and how to order wholesale without traveling to Once.',
      },
      solution: {
        es: 'Creamos reels con ideas para armar una vidriera y mostramos cómo se prepara cada pedido, desde la selección hasta el embalaje.',
        en: 'We made reels with display ideas and showed how the team picks and packs each order.',
      },
      links: [
        {
          label: { es: 'Ver Instagram', en: 'View Instagram' },
          href: 'https://www.instagram.com/lyhaccesorios_/',
        },
      ],
    },
    img: '/assets/clients/lyh-card.jpg',
    video: '/assets/cases/lyh.mp4',
    href: 'https://www.instagram.com/lyhaccesorios_/',
    accent: 'magenta',
  },
  {
    id: 'santa-tuca',
    client: 'Santa Tuca',
    category: { es: 'Creador de contenido', en: 'Content creator' },
    services: ['audiovisual'],
    caseStudy: {
      service: {
        es: 'Edición de reels + YouTube',
        en: 'Reels + YouTube editing',
      },
      links: [
        {
          label: { es: 'Ver Instagram', en: 'View Instagram' },
          href: 'https://www.instagram.com/santatuca',
        },
        {
          label: { es: 'Ver YouTube', en: 'View YouTube' },
          href: 'https://www.youtube.com/watch?v=JJ1ip-b2TWw',
        },
      ],
    },
    /* The one line the tags do not already carry: which formats. */
    desc: {
      es: 'Editamos los videos largos de Santa Tuca para YouTube y sus clips verticales con subtítulos para redes.',
      en: 'We edit Santa Tuca’s long-form YouTube videos and captioned vertical clips for social media.',
    },
    img: '/assets/clients/santa-tuca-card.jpg',
    video: '/assets/cases/santa-tuca.mp4',
    href: 'https://www.instagram.com/santatuca',
    accent: 'blue',
  },
  {
    id: 'chuchones',
    client: 'Chuchones Wines',
    category: { es: 'Vinos boutique', en: 'Boutique wines' },
    services: ['social-media'],
    caseStudy: {
      service: {
        es: 'Gestión de redes sociales',
        en: 'Social media management',
      },
      period: {
        es: 'Proyecto finalizado · marzo–agosto de 2026',
        en: 'Completed project · March–August 2026',
      },
    },
    desc: {
      es: 'Combinamos primeros planos de las botellas y las copas con reels en los que el equipo presenta sus vinos.',
      en: 'We paired close-ups of bottles and glasses with reels featuring the team presenting their wines.',
    },
    img: '/assets/clients/chuchones-card.jpg',
    video: '/assets/cases/chuchones.mp4',
    href: 'https://www.instagram.com/chuchones_wines',
    accent: 'magenta',
  },
  {
    id: 'rsh-consultora',
    client: 'RSH Consultora',
    category: {
      es: 'Licenciado en seguridad e higiene',
      en: 'Health and safety consultancy',
    },
    services: ['social-media'],
    caseStudy: {
      service: {
        es: 'Gestión de redes sociales',
        en: 'Social media management',
      },
      period: {
        es: 'Proyecto finalizado · agosto–diciembre de 2025',
        en: 'Completed project · August–December 2025',
      },
    },
    desc: {
      es: 'Usamos ejemplos de lugares de trabajo para explicar la señalización y la prevención de riesgos en reels.',
      en: 'We used workplace examples to explain safety signage and risk prevention in short videos.',
    },
    img: '/assets/clients/rsh-consultora-card.jpg',
    video: '/assets/cases/rsh-consultora.mp4',
    href: 'https://www.instagram.com/rsh_consultora',
    accent: 'blue',
  },
  {
    id: 'fernanda-estetica',
    client: 'Estética Integral Fernanda',
    category: { es: 'Estética y salud', en: 'Beauty and wellness' },
    services: ['social-media'],
    desc: {
      es: 'Mostramos los tratamientos de cuidado de la piel con explicaciones a cámara y primeros planos del procedimiento.',
      en: 'We paired on-camera explanations with close-ups of skin care treatments.',
    },
    img: '/assets/clients/fernanda-estetica-card.jpg',
    video: '/assets/cases/fernanda-estetica.mp4',
    href: 'https://www.instagram.com/esteticaintegralfernanda',
    accent: 'green',
  },
];

/**
 * The film the threshold opens onto: a loop of colour and circles (its first
 * and last frames match), silent, with its first frame as the poster.
 */
export const UMBRAL_FILM = {
  src: '/assets/umbral.mp4',
  poster: '/assets/umbral-poster.jpg',
};

/**
 * The brand poster behind hero C. Its
 * tagline is part of the artwork, so each language has its own file: the
 * English one has the line reset in the poster's face, Rotis Semi Sans Light
 * Italic, at the same width as the logo above it.
 */
export const POSTER: Localized = {
  es: '/assets/img-06.jpg',
  en: '/assets/img-06-en.jpg',
};

export const PROCESS = [
  {
    id: 'research',
    name: { es: 'Investigamos', en: 'Research' },
    desc: {
      es: 'Antes de crear, necesitamos entender. Hablamos con vos sobre tu negocio, estudiamos a la competencia y seguimos las tendencias de tu sector. Cruzamos las preguntas de tu público con los resultados de tus canales para decidir qué comunicar y a quién.',
      en: 'We start by listening. We get to know your business, study competitors and follow trends in your industry. We compare what people ask with how your channels perform to decide what to say and who needs to hear it.',
    },
    caption: {
      es: 'Ejemplo · De los datos a la estrategia',
      en: 'Example · From data to strategy',
    },
    detail: {
      es: 'Tres marcas reciben preguntas sobre cómo comprar, reservar o pedir un presupuesto. Al comparar lo que comunican con las consultas y las visitas, detectamos una oportunidad común. Mostrar cómo dar el primer paso.',
      en: 'People ask three brands how to buy, book or get a quote. Comparing what brands say with questions and visits reveals an opportunity to make the first step clear.',
    },
  },
  {
    id: 'plan',
    name: { es: 'Planificamos', en: 'Planning' },
    desc: {
      es: 'Convertimos la estrategia en un calendario. Definimos qué vamos a contar, en qué formato y cuándo. En Notion podés revisar cada propuesta, pedir cambios y aprobarla antes de publicar.',
      en: 'We turn the strategy into a calendar, choosing the message, format and timing for each piece. In Notion you can review ideas, request changes and approve them before they go live.',
    },
    caption: {
      es: 'Ejemplo · Así revisás el plan en Notion',
      en: 'Example · Reviewing the plan in Notion',
    },
    detail: {
      es: 'Una pregunta se convierte en un reel sobre cómo reservar una cata. Sumamos el enlace que pidió el cliente y la propuesta aprobada pasa al calendario.',
      en: 'A question becomes a reel about booking a tasting. We add the booking link the client requested and the approved idea goes on the calendar.',
    },
  },
  {
    id: 'create',
    name: { es: 'Creamos', en: 'Production' },
    desc: {
      es: 'Escribimos el guion, elegimos las tomas y editamos el video. También diseñamos las piezas gráficas y la web para que tu marca se reconozca en cada formato.',
      en: 'We write the script, pick the shots and edit the video. We also design graphics and websites so people recognize your brand across formats.',
    },
    caption: {
      es: 'Ejemplo · Del guion a la edición',
      en: 'Example · From script to final cut',
    },
    detail: {
      es: 'Elegimos y ordenamos las tomas de una cata, sumamos los pasos para reservar y mostramos cómo cambia el diseño en una historia de accesorios y una web de arquitectura.',
      en: 'We sequence footage of a tasting, add booking instructions and show how the design changes for an accessories story and an architecture website.',
    },
  },
  {
    id: 'optimize',
    name: { es: 'Optimizamos', en: 'Optimization' },
    desc: {
      es: 'Revisamos en qué momento la gente deja de ver tus reels y qué anuncios generan consultas. Con esos datos probamos cambios. También automatizamos tareas repetitivas para que tu equipo pueda responder más rápido.',
      en: 'We look at where people stop watching your reels and which ads bring in inquiries. We test changes based on what we learn and automate routine tasks so your team can respond faster.',
    },
    caption: {
      es: 'Ejemplo · Reels, anuncios y gestión',
      en: 'Example · Reels, ads and workflows',
    },
    detail: {
      es: 'Adelantamos la toma principal de un reel, comparamos dos llamados a la acción en anuncios y asignamos automáticamente un pedido de presupuesto al equipo de proyectos.',
      en: 'We move the key shot to the start of a reel, compare two ad calls to action and automatically assign a quote request to the projects team.',
    },
  },
] as const;

/** Free-form copy that isn't a repeated list. */
export const COPY = {
  hero: {
    eyebrow: {
      es: 'Agencia de diseño integral y creación de contenido · Buenos Aires',
      en: 'Full-service design and content agency · Buenos Aires',
    },
    a: {
      line1: { es: 'Mirar', en: 'Looking' },
      line2: { es: 'no alcanza', en: "isn't enough" },
      para: {
        es: 'Somos un estudio creativo de Buenos Aires. Diseñamos identidades, producimos contenido y gestionamos redes sociales para marcas.',
        en: "We're a creative studio based in Buenos Aires. We design brand identities, produce content and manage social media for brands.",
      },
      cta: { es: 'Ver casos', en: 'View work' },
    },
    b: {
      eyebrow: { es: 'El umbral', en: 'The threshold' },
      line1: { es: 'Nos movemos', en: 'We move' },
      line2: { es: 'para ver otro ángulo', en: 'to find another angle' },
      para: {
        es: 'El punto donde una identidad dejó de ser lo que era y todavía no es lo que será. Ahí trabajamos.',
        en: "The point where an identity is no longer what it was, and not yet what it will be. That's where we work.",
      },
    },
    c: {
      m1: { es: 'Mirar no alcanza', en: "Looking isn't enough" },
      m2: { es: 'Nos movemos', en: 'We keep moving' },
      m3a: { es: 'Un foco', en: 'One point of focus' },
      m3b: { es: 'Entre la dispersión', en: 'In all the noise' },
      para: {
        es: 'Revelamos el ángulo que ya estaba ahí.',
        en: 'We find the angle that was there all along.',
      },
      label: { es: 'Densidad · el umbral · 2026', en: 'Density · the threshold · 2026' },
    },
    scroll: {
      es: 'Desplazá para cruzar el umbral',
      en: 'Scroll to cross the threshold',
    },
  },
  nosotros: {
    eyebrow: { es: 'Sobre nosotros', en: 'About us' },
    line1: { es: 'Una marca no se inventa.', en: "You don't invent a brand." },
    pre: { es: 'Se ', en: 'You bring it into ' },
    em: { es: 'enfoca', en: 'focus' },
    post: { es: '.', en: '.' },
    hint: {
      es: 'Seguí bajando, el texto enfoca con vos',
      en: 'Scroll on and the words come into focus',
    },
    team: {
      es: 'Somos un equipo multidisciplinario de Buenos Aires.',
      en: 'We’re a multidisciplinary team based in Buenos Aires.',
    },
    sub: {
      es: 'Combinamos estrategia, diseño, producción audiovisual y tecnología para que tu marca se reconozca tanto en un reel como en tu web.',
      en: 'We bring strategy, design, video production and technology together so your brand feels just as familiar in a reel as it does on your website.',
    },
  },
  proceso: {
    eyebrow: { es: 'Nuestro proceso', en: 'Our process' },
    title: { es: 'Cómo trabajamos', en: 'How we work' },
    play: { es: 'Reproducir', en: 'Play' },
    pause: { es: 'Pausar', en: 'Pause' },
    replay: { es: 'Repetir', en: 'Replay' },
    retry: { es: 'Reintentar', en: 'Retry' },
  },
  /* Superposición + Refracción + Umbral read as one block: the label lives
     on the first panel and the other two run on without repeating it. */
  queEsFocus: {
    eyebrow: { es: 'Qué es FOCUS', en: 'The idea behind FOCUS' },
  },
  superposicion: {
    title1: { es: 'El punto donde', en: 'The point where' },
    title2: { es: 'todo cambia', en: 'everything changes' },
    hint: {
      es: 'Movete: el color aparece donde dos estados se cruzan',
      en: 'Move your cursor: color appears where two states overlap',
    },
    /* En touch no hay cursor que mover: el disco va solo y el dedo lo toma
       prestado. La consigna cambia, la idea es la misma. */
    hintTouch: {
      es: 'Tocá y arrastrá: el color aparece donde dos estados se cruzan',
      en: 'Touch and drag: color appears where two states overlap',
    },
  },
  refraccion: {
    /** The word the three light layers spell out. */
    word: { es: 'REFRACCIÓN', en: 'REFRACTION' },
    para: {
      es: 'Ninguna marca tiene un límite claro entre sus capas. Estrategia, imagen y voz se cruzan todo el tiempo. Las separamos para ver de qué está hecha y las volvemos a juntar hasta que la luz es blanca otra vez.',
      en: 'No brand has clean lines between its layers. Strategy, image and voice bleed into each other all the time. We pull them apart to see what the brand is made of, then put them back together until the light runs white again.',
    },
    hint: {
      es: 'Movete y descomponela · quedate quieto y se recompone',
      en: 'Move to pull it apart · hold still to recombine',
    },
    hintTouch: {
      es: 'Arrastrá y descomponela · soltá y se recompone',
      en: 'Drag it apart · let go to recombine',
    },
  },
  umbral: {
    line1: { es: 'Lo que parece una puerta', en: 'What looks like a door' },
    line2: { es: 'resulta ser un mundo', en: 'opens onto a world' },
    hint: { es: 'Bajá: el umbral se abre', en: 'Keep scrolling: the threshold opens' },
  },
  servicios: {
    eyebrow: { es: 'Servicios', en: 'Services' },
    title: { es: 'Qué hacemos', en: 'What we do' },
    intro: {
      es: 'Abrí cada servicio para ver qué hacemos y qué piezas podemos preparar para tu marca.',
      en: "Open a service to see what we do and what we can create for your brand.",
    },
    /* El prisma invertido: cada servicio es una banda del espectro y todas
       convergen en un solo haz blanco, que es la marca del cliente. */
    beam: { es: 'TU MARCA', en: 'YOUR BRAND' },
    beamCta: { es: 'Tu marca: hablemos', en: "Your brand: let's talk" },
  },
  trabajo: {
    open: { es: 'Ver caso', en: 'View project' },
    close: { es: 'Cerrar caso', en: 'Close project' },
    title: { es: 'Casos', en: 'Projects' },
    cta: { es: 'Tu caso acá', en: "You're next" },
    /* The card's link line, by where it goes. */
    visitSite: { es: 'Ver página web', en: 'View website' },
    visitIg: { es: 'Ver Instagram', en: 'View Instagram' },
    /* Under the deck: it turns sideways, the page keeps going down. */
    hint: { es: 'Deslizá de costado para ver más casos', en: 'Swipe sideways for more projects' },
    /* The empty frame that closes the gallery. */
    nextName: { es: 'Tu marca, la próxima', en: 'Your brand, next' },
    nextCat: { es: 'Enfoquemos lo que ya es tuyo', en: "Let's bring yours into focus" },
  },
  foco: {
    eyebrow: { es: 'Nuestra mirada', en: 'Our perspective' },
    first: { es: 'Que te vean.', en: 'Get seen.' },
    second: { es: 'Que te elijan.', en: 'Get chosen.' },
    lead: { es: 'Buscamos dónde se cruzan ', en: 'We look for the overlap between ' },
    emphasis: { es: 'lo que hace única a tu marca', en: 'what makes your brand unique' },
    tail: {
      es: ' y lo que busca tu público. De ahí sale la idea que guía cada pieza.',
      en: ' and what your audience wants. That’s where we find the idea behind every piece.',
    },
    mouse: { es: 'Mové el cursor para mezclar los colores', en: 'Move your cursor to mix the colors' },
    touch: { es: 'Tocá para mezclar los colores', en: 'Touch to mix the colors' },
  },
  contacto: {
    eyebrow: { es: 'Trabajemos juntos', en: "Let’s work together" },
    title1: { es: '¿Qué tenés', en: 'What’s on' },
    title2: { es: 'en mente?', en: 'your mind?' },
    intro: {
      es: 'Contanos sobre tu proyecto y veamos cómo podemos ayudarte.',
      en: 'Tell us about your project and let’s see how we can help.',
    },
    whatsapp: { es: 'Hablemos por WhatsApp', en: 'Chat on WhatsApp' },
    agendar: { es: 'Agendar una reunión', en: 'Book a call' },
    copyMail: { es: 'Copiar correo', en: 'Copy email address' },
    copy: { es: 'Copiar', en: 'Copy' },
    copied: { es: 'Copiado', en: 'Copied' },
    manual: { es: 'Copiá el texto', en: 'Copy manually' },
    waMensaje: {
      es: '¡Hola, Focus! Quería contarles sobre un proyecto que tengo en mente.',
      en: 'Hi Focus! I’d like to tell you about a project I have in mind.',
    },
  },
  footer: {
    nav: { es: 'Explorá', en: 'Explore' },
    direction: { es: 'Dirección creativa', en: 'Creative direction' },
    portfolio: { es: 'Ver portfolio', en: 'View portfolio' },
    top: { es: 'Volver arriba', en: 'Back to top' },
    brandSub: 'creatives',
  },
  cta: { es: 'Hablemos', en: "Let's talk" },
  tagline: { es: 'El punto donde todo cambia', en: 'The point where everything changes' },
  /** The tab title. The server renders the Spanish one; the LanguageProvider
      swaps in the English one for English readers. */
  meta: {
    title: {
      es: 'FOCUS creatives · Agencia de diseño y contenido en Buenos Aires',
      en: 'FOCUS creatives · Design and content agency in Buenos Aires',
    },
  },
  /** What screen readers announce for landmarks and controls; never drawn. */
  a11y: {
    home: { es: 'FOCUS, inicio', en: 'FOCUS, home' },
    openMenu: { es: 'Abrir menú', en: 'Open menu' },
    closeMenu: { es: 'Cerrar menú', en: 'Close menu' },
    menu: { es: 'Navegación', en: 'Navigation' },
    superposicion: { es: 'Superposición', en: 'Overlap' },
    servicios: { es: 'Servicios', en: 'Services' },
    refraccion: { es: 'Refracción', en: 'Refraction' },
    umbral: { es: 'Umbral', en: 'Threshold' },
    trabajo: { es: 'Casos', en: 'Work' },
    prevCase: { es: 'Caso anterior', en: 'Previous project' },
    nextCase: { es: 'Caso siguiente', en: 'Next project' },
    foco: { es: 'Foco', en: 'Focus' },
    contacto: { es: 'Contacto', en: 'Contact' },
  },
} as const;

export const CONTACT = {
  email: 'info@focus-creatives.com',
  whatsapp: '+54 9 11 5926 4267',
  /** Base link. The Contacto section appends the prefilled `?text=`. */
  whatsappHref: 'https://wa.me/5491159264267',
  /**
   * The studio's booking page, behind "Agendar reunión". Any scheduling URL
   * works — Calendly, Cal.com, whatever the studio moves to — because nothing
   * else in the site reads this and the button just opens it.
   */
  meetingHref: 'https://calendly.com/focus-creatives-info/30min',
} as const;
