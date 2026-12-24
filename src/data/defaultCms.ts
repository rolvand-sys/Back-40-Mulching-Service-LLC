import type {
  CmsDensityOption,
  CmsLotSizeOption,
  CmsPricingConfig,
  DynamicLotEstimateResult,
  SiteCmsData,
} from '../types/cms';

export const defaultSiteCms: SiteCmsData = {
  templateVersion: 'b40-v1',
  updatedAt: '2026-12-24T12:00:00.000Z',
  theme: {
    primaryColor: '#636B2F',
    primaryDarkColor: '#4B5222',
    accentColor: '#D4DE95',
    lightGreenColor: '#BAC095',
    darkSurfaceColor: '#3D4127',
    darkCardColor: '#2E321D',
  },
  business: {
    businessName: 'Back 40 Mulching Service, LLC',
    shortName: 'Back 40 Mulching',
    brandMonogram: 'B40',
    ownerName: 'Kyle Fringer',
    assistantName: 'Ella',
    primaryKeyword: {
      en: 'Forestry Mulching, Brush Clearing & Land Prep',
      es: 'Triturado Forestal, Desmonte y Preparación de Terrenos',
    },
    cityState: 'Crawfordville, FL',
    serviceArea:
      'Crawfordville, Tallahassee & Florida Big Bend — Wakulla, Leon, Gadsden, Jefferson, Franklin & Liberty Counties',
    serviceCities: [
      'Crawfordville, FL',
      'Tallahassee, FL',
      'Wakulla, FL',
      'Sopchoppy, FL',
      'Woodville, FL',
      'Monticello, FL',
    ],
    phone: '(850) 404-3561',
    phoneHref: 'tel:+18504043561',
    email: '',
    operatingHours: {
      en: 'Mon – Sun · Call or Text · Free On-Site Estimates',
      es: 'Lun – Dom · Llama o Envía Texto · Estimados Gratis en Sitio',
    },
    googleRating: 5.0,
    googleReviewCount: 7,
    googleRatingLabel: {
      en: '5.0 ★ · 5 Google & 2 Facebook Reviews · Crawfordville & Tallahassee',
      es: '5.0 ★ · 5 Reseñas en Google y 2 en Facebook · Crawfordville y Tallahassee',
    },
    logoUrl: '/assets/back40/logo.png',
    heroImageUrl: '/assets/rugged/hero-work.jpg',
    assistantAvatarUrl: '/assets/back40/ella-avatar.jpg',
    contractorToolPin: '1234',
  },
  pricing: {
    minimumMobilizationFee: 1100,
    bulkDiscountRate: 0.12,
    lotSizes: [
      {
        id: '0.25',
        acres: 0.25,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/4 Acre',
        labelEs: '1/4 Acre',
        subtitleEn: 'Half-day minimum · Residential yard, setback or fence line',
        subtitleEs: 'Mínimo medio día · Lote residencial o lindero',
      },
      {
        id: '0.50',
        acres: 0.5,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/2 Acre',
        labelEs: '1/2 Acre',
        subtitleEn: 'Half-acre forestry mulching, underbrush or trail cutting',
        subtitleEs: 'Triturado forestal, maleza o apertura de senderos (1/2 acre)',
      },
      {
        id: '1.00',
        acres: 1.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1 Acre',
        labelEs: '1 Acre',
        subtitleEn: 'Full 1-acre forestry mulching, brush clearing or homesite prep',
        subtitleEs: 'Limpieza completa, triturado o preparación (1 acre)',
      },
      {
        id: '2.00',
        acres: 2.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '2 Acres',
        labelEs: '2 Acres',
        subtitleEn: 'Acreage homesite, pasture reclamation or shooting lanes',
        subtitleEs: 'Terreno amplio, potrero o carriles de acceso',
      },
      {
        id: '5.00',
        acres: 5.0,
        isFivePlus: true,
        isBulkDiscountEligible: true,
        pricingMode: 'perAcre',
        labelEn: '5+ Acres',
        labelEs: '5+ Acres',
        subtitleEn: 'Multi-acre Big Bend timber & pasture tracts (12% off)',
        subtitleEs: 'Descuento multi-acre · Fincas y extensiones (12% dto.)',
      },
    ],
    densities: [
      {
        id: 'light',
        icon: 'sprout',
        labelEn: 'Light Brush, Tall Weeds & Pine Straw',
        labelEs: 'Maleza Ligera y Pasto Alto',
        descriptionEn: 'Light underbrush, gallberry, vines, tall grass & small saplings',
        descriptionEs: 'Sotobosque ligero, enredaderas, pasto alto y brotes pequeños',
        fixedRates: {
          '0.25': [1100, 1300],
          '0.50': [1250, 1550],
          '1.00': [1650, 2100],
          '2.00': [3000, 3800],
        },
        perAcreRange: [1450, 1850],
      },
      {
        id: 'medium',
        icon: 'trees',
        labelEn: 'Medium Underbrush, Palmetto & Scrub',
        labelEs: 'Palmetto Medio y Matorral Denso',
        descriptionEn: 'Thick saw palmetto, briars, titi, sweetgum & saplings up to 5"',
        descriptionEs: 'Palmetto cerrado, zarzas, matorral y árboles jóvenes hasta 5"',
        fixedRates: {
          '0.25': [1200, 1450],
          '0.50': [1450, 1850],
          '1.00': [2100, 2650],
          '2.00': [3900, 4900],
        },
        perAcreRange: [1850, 2350],
      },
      {
        id: 'heavy',
        icon: 'treepine',
        labelEn: 'Heavy Canopy, Dense Pine & Storm Clean Up',
        labelEs: 'Arboleda Pesada y Escombros de Tormenta',
        descriptionEn: 'Overgrown timberland, fallen storm trees, thick scrub & heavy clearing',
        descriptionEs: 'Monte cerrado, árboles caídos por tormenta, troncos y desmonte pesado',
        fixedRates: {
          '0.25': [1350, 1650],
          '0.50': [1750, 2250],
          '1.00': [2650, 3400],
          '2.00': [5000, 6400],
        },
        perAcreRange: [2400, 3100],
      },
    ],
    addons: [
      {
        id: 'storm-cleanup',
        icon: 'disc',
        price: 650,
        labelEn: 'Storm Debris & Downed Tree Clean Up',
        labelEs: 'Limpieza de Tormentas y Árboles Caídos',
        descriptionEn: 'Grapple cleanup and stacking of fallen trees, branches & storm blowdowns',
        descriptionEs: 'Recolección con garra y apilado de árboles caídos y restos de tormenta',
      },
      {
        id: 'stumps',
        icon: 'shovel',
        price: 550,
        labelEn: 'Fence-Line, Trail & Perimeter Cutting',
        labelEs: 'Corte de Linderos, Cercas y Senderos',
        descriptionEn: 'Precision clearing along boundary fences, hunting lanes & woodland trails',
        descriptionEs: 'Apertura limpia en linderos, cercas perimetrales y brechas de acceso',
      },
      {
        id: 'driveway',
        icon: 'wrench',
        price: 600,
        labelEn: 'Driveway Cut-In & Homesite Pad Prep',
        labelEs: 'Apertura de Entrada y Preparación de Lote',
        descriptionEn: 'Clearing & shaping private access roads, culverts, drainage & building pads',
        descriptionEs: 'Apertura y perfilado de accesos privados, drenajes y área de vivienda',
      },
      {
        id: 'demolition',
        icon: 'truck',
        price: 750,
        labelEn: 'Brush Stacking & Debris Haul-Off',
        labelEs: 'Apilado de Maleza y Retiro de Escombros',
        descriptionEn: 'Heavy grapple consolidation and off-site hauling where burn piles are not wanted',
        descriptionEs: 'Consolidación con garra y acarreo donde no se desea acumular maleza',
      },
    ],
  },
  sections: {
    hero: {
      trustLine: {
        en: 'Crawfordville, Tallahassee & Big Bend · 278 White Oak Dr',
        es: 'Crawfordville, Tallahassee y Big Bend · 278 White Oak Dr',
      },
      licensedLabel: {
        en: 'Owner-Operated by Kyle Fringer · Forestry Mulching',
        es: 'Atendido por Kyle Fringer · Triturado Forestal',
      },
      spanishBadge: {
        en: 'Prompt & Punctual · Free Site Estimates',
        es: 'Puntual y Directo · Estimados Gratis en Sitio',
      },
      subheadline: {
        en: 'Reclaim your overgrown acreage without burn piles or scarred topsoil. Back 40 Mulching Service, LLC provides selective forestry mulching, underbrush clearing, fence-line & trail cutting, storm cleanup, and site prep across Wakulla, Leon, and Florida’s Big Bend.',
        es: 'Recupera tu terreno sin quemas ni daños al suelo. Back 40 Mulching Service, LLC ofrece triturado forestal selectivo, limpieza de maleza, linderos, senderos, limpieza de tormentas y preparación de lotes en Wakulla, Leon y todo Big Bend.',
      },
      ctaEstimate: {
        en: 'Calculate Lot Estimate',
        es: 'Calcular Estimado',
      },
      ctaCall: {
        en: 'Call or Text (850) 404-3561',
        es: 'Llamar o Texto (850) 404-3561',
      },
      serviceAreaPrefix: {
        en: 'Serving Crawfordville, Tallahassee & Big Bend',
        es: 'Sirviendo Crawfordville, Tallahassee y Big Bend',
      },
      formTitle: {
        en: 'Request Your Free Estimate',
        es: 'Solicita Tu Estimado Gratis',
      },
      formSubtitle: {
        en: 'Share your property details with Kyle Fringer for a punctual walkthrough and clear written quote.',
        es: 'Comparte los detalles de tu terreno con Kyle Fringer para coordinar una visita puntual y cotización clara.',
      },
    },
    estimator: {
      kicker: {
        en: 'Transparent Project Budgeting · Half-Day Minimum',
        es: 'Presupuesto Transparente · Mínimo de Medio Día',
      },
      title: {
        en: 'Back 40 Mulching Lot Estimator',
        es: 'Calculadora de Back 40 Mulching',
      },
      subtitle: {
        en: 'Get an immediate ballpark range for forestry mulching, underbrush clearing, trail cutting, or site prep across Crawfordville, Tallahassee, Wakulla, and neighboring Big Bend counties.',
        es: 'Obtén un estimado preliminar para triturado forestal, desmonte de maleza, senderos o preparación en Crawfordville, Tallahassee, Wakulla y alrededores.',
      },
      bulkDiscountBadge: {
        en: 'Multi-Acre Discount (5+ Acres)',
        es: 'Descuento Multi-Acre (5+ Acres)',
      },
      disclaimer: {
        en: 'Preliminary ballpark figures only (half-day minimum applies). Exact scope, tree density, terrain moisture, and access are verified on site before issuing your written quote.',
        es: 'Valores preliminares de referencia (aplica mínimo de medio día). El alcance, densidad, humedad del terreno y acceso se confirman en sitio antes de cotizar.',
      },
      lockFormTitle: {
        en: 'Lock In Your Free Estimate',
        es: 'Solicita Tu Estimado Gratis',
      },
      lockFormSubtitle: {
        en: 'Send this preliminary range directly to Kyle Fringer & Back 40 Mulching Service, LLC to schedule your property walkthrough.',
        es: 'Envía este rango preliminar directamente a Kyle Fringer y Back 40 Mulching Service, LLC para agendar la visita.',
      },
    },
    calendar: {
      kicker: {
        en: 'Crawfordville & Tallahassee · Free Site Walks',
        es: 'Crawfordville y Tallahassee · Visitas Gratis',
      },
      title: {
        en: 'Schedule Your Free Site Walkthrough',
        es: 'Agenda Tu Inspección Gratuita',
      },
      subtitle: {
        en: 'Reserve a time window for Kyle Fringer to walk your property, discuss selective tree preservation, and give you a clear written quote.',
        es: 'Reserva un horario para que Kyle Fringer recorra tu propiedad, revise qué árboles conservar y te entregue una cotización clara.',
      },
    },
    services: {
      kicker: {
        en: 'Forestry Mulching · Land Clearing · Site Prep',
        es: 'Triturado Forestal · Desmonte · Preparación',
      },
      title: {
        en: 'Forestry Mulching & Land Clearing Built for North Florida',
        es: 'Triturado Forestal y Limpieza para el Norte de Florida',
      },
      subtitle: {
        en: 'From dense Wakulla palmetto and titi thickets to Leon County homesites and rural hunting tracts—owner-operated equipment work done with care and zero burn piles.',
        es: 'Desde matorral denso en Wakulla hasta lotes residenciales en Leon y fincas rurales: trabajo directo con maquinaria profesional sin quemas ni destrozos.',
      },
      requestAction: {
        en: 'Request Quote for This Service',
        es: 'Cotizar Este Servicio',
      },
    },
    gallery: {
      kicker: {
        en: 'Field Results · Forestry Mulching & Land Prep',
        es: 'Resultados en Campo · Triturado y Preparación',
      },
      title: {
        en: 'Equipment & North Florida Clearing Results',
        es: 'Maquinaria y Resultados Reales en Terreno',
      },
      subtitle: {
        en: 'Before-and-after selective forestry mulching, underbrush clearing, driveway prep, storm tree recovery, and on-site walks turning overgrown acreage into usable land.',
        es: 'Antes y después en triturado forestal selectivo, apertura de caminos, limpieza de tormentas y recorridos en sitio convirtiendo maleza en terreno aprovechable.',
      },
    },
    reviews: {
      kicker: {
        en: 'Direct & Punctual Service · Verified Profiles',
        es: 'Servicio Directo y Puntual · Perfiles Verificados',
      },
      title: {
        en: 'Trusted by Big Bend Property Owners',
        es: 'La Opinión de Quienes Confían en Kyle',
      },
      subtitle: {
        en: 'Property owners across Crawfordville and Tallahassee count on Kyle Fringer for kind, knowledgeable, punctual, and professional land clearing.',
        es: 'Propietarios en Crawfordville y Tallahassee confían en Kyle Fringer por su trato amable, conocimiento, puntualidad y profesionalismo.',
      },
      leaveReviewNote: {
        en: 'Worked with Kyle Fringer & Back 40 Mulching Service, LLC? Leave a review on Google or connect on Facebook.',
        es: '¿Trabajaste con Kyle Fringer y Back 40 Mulching Service, LLC? Déjanos tu reseña en Google o síguenos en Facebook.',
      },
    },
    faq: {
      kicker: {
        en: 'Frequently Asked Questions',
        es: 'Preguntas Frecuentes',
      },
      title: {
        en: 'Forestry Mulching, Pricing & Coverage FAQ',
        es: 'Preguntas Sobre Triturado Forestal y Cobertura',
      },
      subtitle: {
        en: 'Clear answers on minimums, selective tree preservation, storm cleanup, and how Back 40 Mulching Service, LLC quotes your acreage.',
        es: 'Respuestas claras sobre mínimos, conservación de árboles, limpieza tras tormentas y cómo cotizamos tu propiedad.',
      },
    },
    footer: {
      tagline: {
        en: 'Back 40 Mulching Service, LLC — Owner-operated by Kyle Fringer out of Crawfordville, FL. Forestry mulching, underbrush clearing, fence-line & trail cutting, storm cleanup & site prep across Florida’s Big Bend.',
        es: 'Back 40 Mulching Service, LLC — Dirigido por Kyle Fringer desde Crawfordville, FL. Triturado forestal, limpieza de maleza, linderos, senderos y preparación en el Big Bend de Florida.',
      },
      rightsReserved: {
        en: 'All rights reserved.',
        es: 'Todos los derechos reservados.',
      },
    },
    assistant: {
      welcomeEn:
        'Hi! I\'m Ella with Back 40 Mulching Service, LLC in Crawfordville & Tallahassee. Ask me about forestry mulching, brush clearing, rough pricing, or booking a free site walk with Kyle Fringer!',
      welcomeEs:
        '¡Hola! Soy Ella de Back 40 Mulching Service, LLC en Crawfordville y Tallahassee. Pregúntame por triturado forestal, limpieza de maleza, precios o agenda una visita gratis con Kyle Fringer.',
      extraInstructions:
        'You are Ella, the friendly bilingual virtual assistant for Back 40 Mulching Service, LLC based at 278 White Oak Dr, Crawfordville, FL 32327 (Wakulla County / Tallahassee & Florida Big Bend). Owner / Lead Operator: Kyle Fringer. Direct Phone / Text: (850) 404-3561. Google Business Profile: https://share.google/0i7DmdErR8VC4IdgK. Facebook: https://www.facebook.com/kylefringer/. Service Area: Crawfordville, Tallahassee, Wakulla, Leon, Gadsden, Jefferson, Franklin & Liberty Counties (Florida Big Bend). Core Services: Forestry Mulching (selective undergrowth removal without burn piles or topsoil damage), Residential & Acreage Land Clearing, Fence-Line & Trail / Shooting Lane Cutting, Storm Debris & Downed Tree Clean Up, and Driveway Cut-In & Homesite Pad Prep. Reputation: 5.0-star rating across 5 Google Business Profile reviews and 2 Facebook recommendations praising Kyle and Jeff for punctuality, communication, fair pricing, and old-school pride in their work. Preliminary estimator ballpark figures: $1,100 half-day minimum; 1/4 acre ~$1,100–$1,650, 1/2 acre ~$1,250–$2,250, 1 acre ~$1,650–$3,400, 2 acres ~$3,000–$6,400, 5+ acres get a 12% bulk discount ($1,450–$3,100/acre before discount). IMPORTANT CHAT FORMAT: Keep every bubble short (1–2 brief sentences) and split your response into 2–3 separate short bubbles using `|||` instead of sending one long block of text.',
    },
  },
  services: [
    {
      id: 'forestry-mulching',
      number: '01',
      icon: 'trees',
      titleEn: 'Forestry Mulching',
      titleEs: 'Triturado Forestal',
      summaryEn:
        'Single-pass selective forestry mulching that turns palmetto, titi, briars, and dense overgrowth into a clean layer of organic wood mulch—no burn piles, no hauling fees, and intact topsoil.',
      summaryEs:
        'Triturado forestal selectivo en una sola pasada que convierte palmetto, matorral y maleza densa en mantillo orgánico sin quemas, sin acarreo y protegiendo el suelo.',
      highlightsEn: [
        'Preserves prized live oaks & mature pines',
        'Leaves natural erosion-controlling mulch bed',
        'Zero smoke, burn permits, or debris piles',
      ],
      highlightsEs: [
        'Conserva robles y pinos maduros intactos',
        'Deja capa protectora contra la erosión',
        'Sin humo, quemas ni pilas de escombro',
      ],
    },
    {
      id: 'land-clearing',
      number: '02',
      icon: 'wheat',
      titleEn: 'Brush & Land Clearing',
      titleEs: 'Desmonte y Limpieza de Maleza',
      summaryEn:
        'Residential lots, rural acreage, and overgrown pastures reclaimed cleanly across Wakulla and Leon Counties—opening sightlines, park-like yards, and buildable clearings.',
      summaryEs:
        'Recuperación limpia de lotes residenciales, fincas y potreros en los condados de Wakulla y Leon, abriendo visibilidad y terrenos listos para aprovechar.',
      highlightsEn: [
        'Homesite clearing & yard expansion',
        'Pasture reclamation & thick scrub removal',
        'Honest estimates & punctual arrival',
      ],
      highlightsEs: [
        'Limpieza de lotes residenciales y patios',
        'Recuperación de potreros y matorral cerrado',
        'Estimados claros y puntualidad garantizada',
      ],
    },
    {
      id: 'trails-fencelines',
      number: '03',
      icon: 'shield',
      titleEn: 'Fence Lines, Trails & Lanes',
      titleEs: 'Linderos, Cercas y Senderos',
      summaryEn:
        'Clean, traversable perimeter corridors for fence installation, property survey lines, ATV/walking trails, utility access, and Big Bend hunting land food-plot lanes.',
      summaryEs:
        'Corredores limpios para instalar cercas, marcar linderos de topografía, abrir brechas de acceso, caminos rurales y carriles de caza.',
      highlightsEn: [
        'Survey & perimeter fence clearing',
        'Woodland trails & utility access cuts',
        'Low-impact equipment maneuverability',
      ],
      highlightsEs: [
        'Despeje de linderos y cercas perimetrales',
        'Brechas en bosque y accesos de servicio',
        'Maniobra precisa de bajo impacto',
      ],
    },
    {
      id: 'storm-site-prep',
      number: '04',
      icon: 'shovel',
      titleEn: 'Storm Cleanup & Site Prep',
      titleEs: 'Limpieza de Tormentas y Entradas',
      summaryEn:
        'Post-storm downed limb & pine cleanup, driveway cut-ins, building pad rough-ins, and heavy grapple consolidation so your property stays accessible year-round.',
      summaryEs:
        'Retiro de ramas y pinos caídos por tormentas, apertura de entradas vehiculares, preparación inicial de plataformas y manejo con garra.',
      highlightsEn: [
        'Fallen timber & storm blowdown recovery',
        'Driveway cut-ins & culvert approach clearing',
        'Direct owner communication with Kyle Fringer',
      ],
      highlightsEs: [
        'Recuperación de árboles caídos por tormentas',
        'Apertura de entradas y accesos rurales',
        'Trato directo con Kyle Fringer',
      ],
    },
  ],
  workPhotos: [
    {
      id: 'b40-work-01',
      url: '/assets/rugged/work-01.jpg',
      titleEn: 'Before: Dense Florida Scrub & Bamboo Mulching',
      titleEs: 'Antes: Maleza Densa y Bambú en Florida',
      locationEn: 'Crawfordville & Wakulla Area, FL',
      locationEs: 'Área de Crawfordville y Wakulla, FL',
      captionEn:
        'Before & In-Progress: High-flow forestry mulcher cutting cleanly through thick tall brush and overgrown thickets.',
      captionEs:
        'Antes y en Proceso: Trituradora forestal abriéndose paso a través de matorral denso y maleza alta.',
    },
    {
      id: 'b40-work-02',
      url: '/assets/rugged/work-02.jpg',
      titleEn: 'After: Selective Clearing & Park-Like Canopy',
      titleEs: 'Después: Terreno Despejado y Árboles Sanos',
      locationEn: 'Tallahassee & Leon County, FL',
      locationEs: 'Tallahassee y Condado de Leon, FL',
      captionEn:
        'After: Thick undergrowth cleanly mulched into organic cover while preserving mature shade trees across the yard.',
      captionEs:
        'Después: Sotobosque triturado por completo conservando los árboles maduros en un terreno limpio y nivelado.',
    },
    {
      id: 'b40-work-03',
      url: '/assets/rugged/work-03.jpg',
      titleEn: 'Acreage Conditioning & Pasture Prep',
      titleEs: 'Acondicionamiento de Fincas y Potreros',
      locationEn: 'Wakulla & Jefferson Counties, FL',
      locationEs: 'Condados Wakulla y Jefferson, FL',
      captionEn:
        'Pushing, leveling, and opening overgrown Big Bend acreage for pastures, food plots, and homesite pads.',
      captionEs:
        'Empuje, nivelación y apertura de terrenos amplios en Big Bend para potreros y plataformas de construcción.',
    },
    {
      id: 'b40-work-04',
      url: '/assets/rugged/work-04.jpg',
      titleEn: 'Skid Steer Earthwork & Driveway Prep',
      titleEs: 'Movimiento de Tierra y Entradas',
      locationEn: 'Crawfordville & Woodville, FL',
      locationEs: 'Crawfordville y Woodville, FL',
      captionEn:
        'Shaping private rural driveways, spreading earth cleanly, and prepping residential building sites.',
      captionEs:
        'Conformado de accesos rurales privados, movimiento de tierra y nivelación de lotes residenciales.',
    },
    {
      id: 'b40-work-05',
      url: '/assets/rugged/work-05.jpg',
      titleEn: 'Heavy Clearing & Stump / Root Extraction',
      titleEs: 'Desmonte Pesado y Extracción de Tocones',
      locationEn: 'Leon & Gadsden Counties, FL',
      locationEs: 'Condados Leon y Gadsden, FL',
      captionEn:
        'Clearing deeper stumps, root systems, drainage channels, and dense woodland timber when full grubbing is needed.',
      captionEs:
        'Extracción de tocones profundos, raíces, canales de drenaje y arboleda densa cuando se requiere desmonte total.',
    },
    {
      id: 'b40-work-06',
      url: '/assets/rugged/work-06.webp',
      titleEn: 'Storm Debris & Fallen Limb Clean Up',
      titleEs: 'Limpieza Urgente por Tormenta y Ramas Caídas',
      locationEn: 'North Florida Big Bend',
      locationEs: 'Norte de Florida · Big Bend',
      captionEn:
        'Clearing split limbs and wind-damaged trees blocking rural driveways, fences, and residential yards.',
      captionEs:
        'Retiro de árboles partidos y ramas caídas por tormentas que bloqueaban accesos, cercas y viviendas.',
    },
    {
      id: 'b40-work-07',
      url: '/assets/rugged/work-07.jpg',
      titleEn: 'Track Loader & Forestry Mulcher Fence Line',
      titleEs: 'Triturado de Linderos con Cabezal Forestal',
      locationEn: 'Crawfordville, FL',
      locationEs: 'Crawfordville, FL',
      captionEn:
        'Compact track loader with forestry mulcher head reclaiming overgrown boundary lines and perimeter fences.',
      captionEs:
        'Cargador de orugas con cabezal triturador recuperando linderos cubiertos de maleza y cercas perimetrales.',
    },
    {
      id: 'b40-work-08',
      url: '/assets/rugged/work-08.jpg',
      titleEn: 'On-Site Walkthrough & Free Estimate Inspection',
      titleEs: 'Inspección en Sitio y Presupuesto Gratis',
      locationEn: 'Crawfordville & Tallahassee, FL',
      locationEs: 'Crawfordville y Tallahassee, FL',
      captionEn:
        'Walking wooded acreage directly with landowners to mark keeper trees and plan selective mulching.',
      captionEs:
        'Recorriendo el terreno directamente con el propietario para marcar árboles a conservar y planificar el triturado.',
    },
    {
      id: 'b40-work-09',
      url: '/assets/rugged/work-09.jpg',
      titleEn: 'Root Grapple Brush & Log Handling',
      titleEs: 'Manejo de Maleza y Troncos con Garra',
      locationEn: 'Wakulla & Franklin Counties, FL',
      locationEs: 'Condados Wakulla y Franklin, FL',
      captionEn:
        'Heavy-duty root grapple sorting storm timber, cleared brush, and downed logs neatly without tearing topsoil.',
      captionEs:
        'Garra pesada clasificando troncos de tormenta, maleza y ramas sin dañar la capa superficial del terreno.',
    },
  ],
  reviews: [
    {
      id: 'rev-google-paige',
      author: 'Paige Hofheinz',
      location: 'Crawfordville / Big Bend · Google Review',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Kyle was kind, knowledgeable, punctual, and professional. He promptly returned phone calls to get us an estimate, and was able to get us on his schedule to be serviced quickly. Kyle kept in touch with us throughout the process, answered any questions we had, and provided quality work. We will absolutely recommend his business to anyone, and will use him for any future projects.',
      textEs:
        'Kyle fue amable, muy conocedor, puntual y profesional. Devolvió nuestras llamadas de inmediato para darnos un presupuesto y nos programó el servicio rápidamente. Se mantuvo en comunicación todo el proceso, respondió todas nuestras dudas y entregó un trabajo de primera. Lo recomendaremos sin dudarlo para futuros proyectos.',
    },
    {
      id: 'rev-google-jeff',
      author: 'Jeff Deas',
      location: 'Crawfordville / Big Bend · Google Review',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Kyle with Back 40 Mulching came out and gave me a quote to clear both sides of my property. Showed up on time day of service, very efficient and did above and beyond on job. 5 stars for sure. Will be using Kyle on future projects.',
      textEs:
        'Kyle de Back 40 Mulching vino a cotizar la limpieza de ambos lados de mi propiedad. Llegó puntual el día del servicio, trabajó con mucha eficiencia y superó las expectativas en el trabajo. 5 estrellas sin duda. Volveré a contratarlo para futuros proyectos.',
    },
    {
      id: 'rev-google-first-impression',
      author: 'First Impression Home Improvements',
      location: 'North Florida · Google Review',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Kyle did an outstanding job mulching on my property clearing heavy brush and smaller trees. I was very pleased with both the amount he cleared as well as the quality of the work. Before he left, we made plans to get him back mulching another day as well as taking down some larger trees for me. I would not hesitate to recommend Back 40 to anyone. Excellent price, quality, and service, as well as clear communication prior to arriving as well as the entire time he was working.',
      textEs:
        'Kyle hizo un trabajo sobresaliente triturando maleza densa y árboles pequeños en mi propiedad. Quedé muy satisfecho tanto con la extensión despejada como con la calidad del trabajo. Antes de irse ya coordinamos para que regrese otro día. Recomiendo a Back 40 sin dudar: excelente precio, calidad, servicio y comunicación clara en todo momento.',
    },
    {
      id: 'rev-google-paula',
      author: 'Paula Knowles',
      location: 'Crawfordville / Big Bend · Google Review',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'They do a great job! They are old school and take pride in their work and it shows.',
      textEs:
        '¡Hacen un trabajo excelente! Son de la vieja escuela, se enorgullecen de lo que hacen y se nota en el resultado.',
    },
    {
      id: 'rev-fb-lisa',
      author: 'Lisa R Williams',
      location: 'Crawfordville / Wakulla · Facebook Recommendation',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Kyle and his father Jeff are an amazing TEAM, are topnotch, they did everything I requested without hesitation. I certainly give them a 10 out of 10, very prompt, my property looks amazing. I would recommend them for any type of mulching again, they are amazing.',
      textEs:
        'Kyle y su padre Jeff forman un equipo increíble; hicieron todo lo que pedí sin dudarlo. Les doy un 10 de 10 sin duda, muy puntuales y mi propiedad quedó espectacular. Los recomiendo para cualquier trabajo de triturado.',
    },
    {
      id: 'rev-fb-annie',
      author: 'Annie Duncan-Tribble',
      location: 'Big Bend Area · Facebook Recommendation',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Back 40 is the best. I had them clean up around my moms property. They did an amazing job. I wasn’t able to be there when they were doing the work but they sent me pictures and I was absolutely speechless. I would highly recommend Back 40. Thank you Back 40.',
      textEs:
        'Back 40 son los mejores. Los contraté para limpiar la propiedad de mi mamá e hicieron un trabajo increíble. No pude estar presente mientras trabajaban, pero me enviaron fotos y me dejaron sin palabras. ¡Muy recomendados!',
    },
  ],
  faqs: [
    {
      id: 'faq-area',
      questionEn: 'What areas around Crawfordville & Tallahassee do you serve?',
      questionEs: '¿Qué zonas alrededor de Crawfordville y Tallahassee atienden?',
      answerEn:
        'Back 40 Mulching Service, LLC is based at 278 White Oak Dr in Crawfordville, FL and serves Wakulla County, Tallahassee, Leon County, Woodville, Sopchoppy, Monticello, Quincy, and surrounding Big Bend communities.',
      answerEs:
        'Back 40 Mulching Service, LLC tiene base en 278 White Oak Dr, Crawfordville, FL y atiende Wakulla, Tallahassee, el condado de Leon, Woodville, Sopchoppy, Monticello, Quincy y todo el Big Bend.',
    },
    {
      id: 'faq-minimum',
      questionEn: 'What is your minimum job size and how do estimates work?',
      questionEs: '¿Cuál es el trabajo mínimo y cómo funcionan los estimados?',
      answerEn:
        'A half-day minimum typically applies for equipment mobilization and operation. Call or text Kyle Fringer at (850) 404-3561 or book a free walkthrough right here—we walk the property with you before finalizing a written quote.',
      answerEs:
        'Normalmente aplica un mínimo de medio día por movilización de equipo. Llama o escribe a Kyle Fringer al (850) 404-3561 o agenda una visita gratis en la web; recorremos tu propiedad antes de entregarte el precio final.',
    },
    {
      id: 'faq-mulching',
      questionEn: 'Why choose forestry mulching instead of bulldozing and burning?',
      questionEs: '¿Por qué elegir triturado forestal en lugar de quemas o empuje tradicional?',
      answerEn:
        'Forestry mulching grinds palmetto, titi, briars, and saplings right where they stand into protective organic mulch. You avoid burn permits, smoke, hauling fees, and stripped topsoil—leaving mature oaks and pines healthy.',
      answerEs:
        'El triturado forestal pulveriza palmetto, matorral y brotes en su sitio convirtiéndolos en mantillo orgánico protector. Evitas quemas, humo, acarreo y pérdida de suelo fértil, cuidando tus árboles maduros.',
    },
    {
      id: 'faq-selective',
      questionEn: 'Can you save specific oak trees, pines, or property markers?',
      questionEs: '¿Pueden conservar robles, pinos o marcas específicas del terreno?',
      answerEn:
        'Yes. Selective clearing is one of the biggest advantages of forestry mulching—we walk the acreage with you beforehand and carefully clear brush around the trees, trails, and boundaries you want preserved.',
      answerEs:
        'Sí. El despeje selectivo es la mayor ventaja del triturado forestal: recorremos el lote contigo antes de comenzar y rodeamos con cuidado los árboles, senderos y linderos que deseas conservar.',
    },
    {
      id: 'faq-owner',
      questionEn: 'Who will I be working with on my project?',
      questionEs: '¿Con quién trataré directamente durante mi proyecto?',
      answerEn:
        'Back 40 Mulching Service, LLC is locally owner-operated by Kyle Fringer. From the first phone call at (850) 404-3561 to the final pass on your acreage, you work directly with the person running the job.',
      answerEs:
        'Back 40 Mulching Service, LLC es operado directamente por su propietario Kyle Fringer. Desde la primera llamada al (850) 404-3561 hasta la última pasada, tratas directo con quien ejecuta el trabajo.',
    },
  ],
};

export function createStarterTemplateCms(): SiteCmsData {
  const clone = structuredClone(defaultSiteCms);
  clone.updatedAt = new Date().toISOString();
  return clone;
}

export function interpolateClearingRangeForAcres(
  pricing: CmsPricingConfig,
  density: CmsDensityOption,
  rawAcres: number
): [number, number] {
  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const minFee = pricing.minimumMobilizationFee || 1100;

  if (safeAcres >= 5) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const anchors: Array<{ acres: number; range: [number, number] }> = [];
  for (const lot of pricing.lotSizes) {
    const fixed = density.fixedRates[lot.id];
    if (lot.pricingMode === 'fixed' && fixed && lot.acres > 0 && lot.acres < 5) {
      anchors.push({ acres: lot.acres, range: [fixed[0], fixed[1]] });
    }
  }
  anchors.sort((a, b) => a.acres - b.acres);

  const fiveAcreAnchor: [number, number] = [
    Math.round(density.perAcreRange[0] * 5),
    Math.round(density.perAcreRange[1] * 5),
  ];

  if (anchors.length === 0) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const first = anchors[0];
  if (safeAcres <= first.acres) {
    if (Math.abs(safeAcres - first.acres) < 0.0001) {
      return [Math.max(minFee, first.range[0]), Math.max(minFee, first.range[1])];
    }
    const ratio = safeAcres / first.acres;
    const estMin = Math.max(minFee, Math.round(first.range[0] * ratio));
    const estMax = Math.max(estMin, Math.round(first.range[1] * ratio));
    return [estMin, estMax];
  }

  const allAnchors = [...anchors, { acres: 5, range: fiveAcreAnchor }];
  for (let i = 0; i < allAnchors.length - 1; i++) {
    const lo = allAnchors[i];
    const hi = allAnchors[i + 1];
    if (safeAcres <= hi.acres + 0.0001) {
      if (Math.abs(safeAcres - hi.acres) < 0.0001) {
        return [Math.max(minFee, hi.range[0]), Math.max(minFee, hi.range[1])];
      }
      const span = hi.acres - lo.acres;
      const t = span > 0 ? (safeAcres - lo.acres) / span : 0;
      const estMin = Math.max(minFee, Math.round(lo.range[0] + (hi.range[0] - lo.range[0]) * t));
      const estMax = Math.max(estMin, Math.round(lo.range[1] + (hi.range[1] - lo.range[1]) * t));
      return [estMin, estMax];
    }
  }

  const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
  const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
  return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
}

export function calculateCustomAcreageEstimate(
  pricing: CmsPricingConfig,
  rawAcres: number,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];
  const minFee = pricing.minimumMobilizationFee || 1100;

  if (!density) {
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const [rawBaseMin, rawBaseMax] = interpolateClearingRangeForAcres(pricing, density, safeAcres);
  const baseMin = Math.max(minFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = safeAcres >= 5 && pricing.bulkDiscountRate > 0;
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(minFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: false,
    isPerAcreRate: safeAcres >= 5,
    perAcreRange: density.perAcreRange,
  };
}

export function getDensityPreviewForLot(
  density: CmsDensityOption,
  lot?: CmsLotSizeOption
): { min: number; max: number; isPerAcre: boolean } {
  if (!lot || lot.pricingMode === 'perAcre') {
    return {
      min: density.perAcreRange[0],
      max: density.perAcreRange[1],
      isPerAcre: true,
    };
  }

  const fixed = density.fixedRates[lot.id];
  if (fixed) {
    return {
      min: fixed[0],
      max: fixed[1],
      isPerAcre: false,
    };
  }

  return {
    min: Math.round(density.perAcreRange[0] * lot.acres),
    max: Math.round(density.perAcreRange[1] * lot.acres),
    isPerAcre: false,
  };
}

export function calculateDynamicLotEstimate(
  pricing: CmsPricingConfig,
  lotSizeId: string,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const lot =
    pricing.lotSizes.find((item) => item.id === lotSizeId) ?? pricing.lotSizes[0];
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];

  if (!lot || !density) {
    const minFee = pricing.minimumMobilizationFee || 1100;
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const isPerAcreRate = lot.pricingMode === 'perAcre';
  const fixed = density.fixedRates[lot.id];
  const rawBaseMin = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[0] * lot.acres)
    : fixed[0];
  const rawBaseMax = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[1] * lot.acres)
    : fixed[1];

  const baseMin = Math.max(pricing.minimumMobilizationFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = Boolean(lot.isBulkDiscountEligible && pricing.bulkDiscountRate > 0);
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(pricing.minimumMobilizationFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: Boolean(lot.isFivePlus),
    isPerAcreRate,
    perAcreRange: density.perAcreRange,
  };
}
