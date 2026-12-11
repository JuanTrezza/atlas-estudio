export type DisciplineKey = 'all' | 'identidad' | 'digital' | 'movimiento' | 'arte';

export type JournalCategory = 'all' | 'TIPOGRAFÍA' | 'ARCHIVOS' | 'MOVIMIENTO' | 'EXHIBICIONES';

export interface ProjectItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  category: string;
  disciplines: Exclude<DisciplineKey, 'all'>[];
  year: string;
  city: string;
  plateVariant: number;
  plateCode: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  metrics: { label: string; value: string }[];
  credits: { role: string; name: string }[];
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  discipline: Exclude<DisciplineKey, 'all'>;
  timeline: string;
  deliverables: string[];
  highlightDot?: boolean;
}

export interface EngagementModel {
  code: string;
  title: string;
  duration: string;
  description: string;
  idealFor: string;
}

export interface ProcessPhase {
  phase: string;
  title: string;
  description: string;
  outputs: string[];
  isAccent?: boolean;
}

export interface StudioMetric {
  target: number;
  suffix?: string;
  padZero?: number;
  label: string;
  accent?: boolean;
}

export interface TeamMember {
  code: string;
  name: string;
  role: string;
  studio: string;
  since: string;
  bio: string;
  plateVariant: number;
}

export interface AwardItem {
  year: string;
  title: string;
  project: string;
  city: string;
}

export interface JournalArticle {
  slug: string;
  issue: string;
  category: Exclude<JournalCategory, 'all'>;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  author: string;
  authorRole: string;
  plateVariant: number;
  pullQuote: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'kunsthalle-winterhafen',
    slug: 'kunsthalle-winterhafen',
    number: '01',
    title: 'KUNSTHALLE WINTERHAFEN',
    category: 'IDENTIDAD / ARCHIVO DIGITAL',
    disciplines: ['identidad', 'digital'],
    year: '2026',
    city: 'ZÚRICH, SUIZA',
    plateVariant: 0,
    plateCode: 'FIG. 01 — ARCHIVO MODULAR',
    summary:
      'Rediseño integral del sistema de identidad institucional y arquitectura del archivo digital histórico que reúne más de cuatro décadas de exhibiciones contemporáneas.',
    challenge:
      'La institución necesitaba unificar su comunicación impresa de gran formato con un catálogo curatorial navegable en tres idiomas sin resignar rigor tipográfico ni velocidad de consulta.',
    solution:
      'Construimos una retícula estricta de 12 columnas compartida entre afiches callejeros F4, señalética interna y la interfaz web del archivo, logrando lectura instantánea de más de 420 exposiciones históricas.',
    deliverables: [
      'Sistema tipográfico trilingüe y retícula modular de afiches',
      'Archivo digital de 420+ exhibiciones con búsqueda facetada',
      'Manual integral de señalética espacial y papelería curatorial',
    ],
    metrics: [
      { label: 'ARCHIVO INDEXADO', value: '420+ MUESTRAS' },
      { label: 'TRÁFICO EDITORIAL', value: '+165% EN 6 MESES' },
      { label: 'TIEMPO DE CARGA', value: '0.4 SEG' },
    ],
    credits: [
      { role: 'DIRECCIÓN GENERAL', name: 'Lucía Valdés' },
      { role: 'ARQUITECTURA DIGITAL', name: 'Tomás Echeverría' },
      { role: 'CURADURÍA CLIENTE', name: 'Equipo Winterhafen' },
    ],
  },
  {
    id: 'bienal-ciudades-anfibias',
    slug: 'bienal-de-ciudades-anfibias',
    number: '02',
    title: 'BIENAL DE CIUDADES ANFIBIAS',
    category: 'SISTEMA EXPOSITIVO / MOVIMIENTO',
    disciplines: ['identidad', 'movimiento', 'arte'],
    year: '2025',
    city: 'VENECIA, ITALIA',
    plateVariant: 1,
    plateCode: 'FIG. 02 — PROPORCIÓN ESPACIAL',
    summary:
      'Dirección visual, gráfica de sala y sistema de tipografía cinética para el pabellón de investigación urbana en el antiguo arsenal.',
    challenge:
      'Articular cuarenta maquetas arquitectónicas, planos técnicos y pantallas de proyección dentro de una nave industrial de ladrillo del siglo XVI sin saturar el recorrido.',
    solution:
      'Diseñamos paneles estructurales en aluminio anodizado y papel de algodón crema, sincronizados con piezas audiovisuales de datos urbanos que marcan el pulso de cada sala.',
    deliverables: [
      'Gráfica mural modular en acero y papel de archivo',
      'Secuencias cinéticas de datos urbanos para 12 pantallas',
      'Catálogo bilingüe impreso de 320 páginas',
    ],
    metrics: [
      { label: 'VISITANTES EN SALA', value: '285.000+' },
      { label: 'PIEZAS GRÁFICAS', value: '140 PANELES' },
      { label: 'EDICIÓN IMPRESA', value: '3.500 EJEMPLARES' },
    ],
    credits: [
      { role: 'DIRECCIÓN DE ARTE', name: 'Clara Bevilacqua' },
      { role: 'SISTEMAS DE MOVIMIENTO', name: 'Mateo Quiroga' },
      { role: 'PRODUCCIÓN LOCAL', name: 'Taller Laguna Norte' },
    ],
  },
  {
    id: 'edition-ubermass',
    slug: 'edition-ubermass',
    number: '03',
    title: 'EDITION ÜBERMASS',
    category: 'PLATAFORMA EDITORIAL / TIPOGRAFÍA',
    disciplines: ['digital', 'arte'],
    year: '2025',
    city: 'ZÚRICH / BUENOS AIRES',
    plateVariant: 2,
    plateCode: 'FIG. 03 — PLIEGO EDITORIAL',
    summary:
      'Plataforma de comercio y archivo bibliográfico para una de las editoriales independientes de fotografía y arte contemporáneo más influyentes de Europa.',
    challenge:
      'Trasladar la materialidad del libro impreso —gramajes, encuadernación y retícula— a una tienda rápida con visor de pliegos en alta definición.',
    solution:
      'Desarrollamos una arquitectura web estática de latencia mínima con fichas técnicas bibliográficas completas, índices cruzados por autor y previsualización de páginas en escala real.',
    deliverables: [
      'Plataforma web editorial con visor de dobles páginas',
      'Sistema de catalogación por colección, fotógrafo y año',
      'Colección de 4 monografías conmemorativas de diseño suizo',
    ],
    metrics: [
      { label: 'TÍTULOS EN CATÁLOGO', value: '340+ LIBROS' },
      { label: 'CONVERSIÓN DIRECTA', value: '+42% ANUAL' },
      { label: 'RECONOCIMIENTO', value: 'CÍRCULO TIPOGRÁFICO 2025' },
    ],
    credits: [
      { role: 'SISTEMA EDITORIAL', name: 'Lucía Valdés' },
      { role: 'INGENIERÍA FRONTEND', name: 'Tomás Echeverría' },
      { role: 'EDICIÓN', name: 'Edition Übermass' },
    ],
  },
  {
    id: 'buhne-nordkreuz',
    slug: 'buhne-nordkreuz-berlin',
    number: '04',
    title: 'BÜHNE NORDKREUZ BERLIN',
    category: 'IDENTIDAD DE TEMPORADA / TIPO CINÉTICO',
    disciplines: ['identidad', 'movimiento'],
    year: '2024',
    city: 'BERLÍN, ALEMANIA',
    plateVariant: 3,
    plateCode: 'FIG. 04 — TENSIÓN ESCÉNICA',
    summary:
      'Identidad de temporada 2024/2025 y sistema de animación tipográfica generativa para cartelería callejera, vestíbulo y boletería digital.',
    challenge:
      'Dotar de coherencia visual a catorce estrenos teatrales con estéticas escénicas disímiles mediante una matriz geométrica de alto contraste.',
    solution:
      'Creamos una herramienta tipográfica paramétrica capaz de transformar títulos dramáticos en composiciones estáticas para serigrafía y bucles cinéticos en marquesinas LED.',
    deliverables: [
      'Serie de 14 afiches de temporada en serigrafía bicolor',
      'Motor de tipografía cinética para marquesinas LED',
      'Sistema de boletería y programa de mano digital',
    ],
    metrics: [
      { label: 'ESTRENOS CUBIERTOS', value: '14 OBRAS' },
      { label: 'OCUPACIÓN DE SALA', value: '96% PROMEDIO' },
      { label: 'DISTINCIÓN', value: 'MURO DE AFICHES 2024' },
    ],
    credits: [
      { role: 'MOVIMIENTO CINÉTICO', name: 'Mateo Quiroga' },
      { role: 'IDENTIDAD VISUAL', name: 'Lucía Valdés' },
      { role: 'DRAMATURGIA', name: 'Equipo Nordkreuz' },
    ],
  },
  {
    id: 'werkschule-archiv',
    slug: 'werkschule-archiv-dessau',
    number: '05',
    title: 'WERKSCHULE ARCHIV DESSAU',
    category: 'SEÑALÉTICA / EXPERIENCIA WEB',
    disciplines: ['digital', 'arte'],
    year: '2024',
    city: 'DESSAU, ALEMANIA',
    plateVariant: 4,
    plateCode: 'FIG. 05 — ORIENTACIÓN GEOMÉTRICA',
    summary:
      'Sistema integral de orientación arquitectónica para el nuevo edificio de exhibiciones y guía web interactiva vinculada a piezas de colección.',
    challenge:
      'Integrar monolitos informativos de acero pavonado sin competir con la transparencia racionalista del edificio histórico.',
    solution:
      'Planteamos tótems de lectura bilingüe en proporción aurea junto a una guía web accesible desde el navegador del visitante sin descargar aplicaciones externas.',
    deliverables: [
      '28 monolitos de señalética y pictogramas geométricos',
      'Guía web de sala sin instalación con audioguía curatorial',
      'Sistema de etiquetado museográfico para 600+ objetos',
    ],
    metrics: [
      { label: 'PIEZAS DOCUMENTADAS', value: '620 OBJETOS' },
      { label: 'USO DE GUÍA WEB', value: '74% VISITANTES' },
      { label: 'IDIOMAS SOPORTADOS', value: 'DE / EN / ES' },
    ],
    credits: [
      { role: 'SEÑALÉTICA ESPACIAL', name: 'Clara Bevilacqua' },
      { role: 'EXPERIENCIA WEB', name: 'Tomás Echeverría' },
      { role: 'ARCHIVO HISTÓRICO', name: 'Stiftung Werkschule' },
    ],
  },
  {
    id: 'umbral-sonoro',
    slug: 'umbral-sonoro-barcelona',
    number: '06',
    title: 'UMBRAL SONORO BARCELONA',
    category: 'IDENTIDAD DE FESTIVAL / TRANSMISIÓN',
    disciplines: ['movimiento', 'digital'],
    year: '2023',
    city: 'BARCELONA, ESPAÑA',
    plateVariant: 5,
    plateCode: 'FIG. 06 — SEÑAL EN VIVO',
    summary:
      'Identidad audiovisual en tiempo real, escenografía tipográfica para el auditorio principal y paquete gráfico de transmisión global.',
    challenge:
      'Responder en vivo a ponencias de arte sonoro e inteligencia creativa mediante gráficas vectoriales reactivas a audio y reloj de escenario.',
    solution:
      'Programamos módulos generativos de alta legibilidad en bermellón y crema sobre negro absoluto, operables directamente por el equipo técnico del festival.',
    deliverables: [
      'Sistema visual de escenario en 8K para auditorio de 1.800 plazas',
      'Paquete de títulos cinéticos y cortinillas de streaming',
      'Aplicación de agenda y mapa interactivo para acreditados',
    ],
    metrics: [
      { label: 'AUDIENCIA EN VIVO', value: '18.500 ASISTENTES' },
      { label: 'HORAS DE STREAMING', value: '42 H CONTINUAS' },
      { label: 'PONENCIAS', value: '86 CHARLAS' },
    ],
    credits: [
      { role: 'DIRECCIÓN CINÉTICA', name: 'Mateo Quiroga' },
      { role: 'SISTEMA DE AGENDA', name: 'Tomás Echeverría' },
      { role: 'DIRECCIÓN FESTIVAL', name: 'Curaduría Umbral Sonoro' },
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'IDENTIDAD DE MARCA',
    description:
      'Marcas institucionales, jerarquías tipográficas a medida, gráfica de exhibiciones y manuales integrales de diseño.',
    discipline: 'identidad',
    timeline: '8 A 14 SEMANAS',
    highlightDot: true,
    deliverables: [
      'Sistemas de identidad institucional y cultural',
      'Jerarquías tipográficas y logotipos geométricos',
      'Manuales de normas gráficas e identidad de temporada',
    ],
  },
  {
    number: '02',
    title: 'ARCHIVOS DIGITALES',
    description:
      'Sitios web editoriales, catálogos razonados navegables, flujos de boletería y sistemas de publicación estática de alta velocidad.',
    discipline: 'digital',
    timeline: '10 A 16 SEMANAS',
    deliverables: [
      'Archivos curatoriales y catálogos razonados',
      'Plataformas de publicación editorial de alto rendimiento',
      'Sistemas de boletería y programación de salas',
    ],
  },
  {
    number: '03',
    title: 'SISTEMAS DE MOVIMIENTO',
    description:
      'Tipografía cinética, secuencias de títulos para festivales, proyecciones escénicas y kits de movimiento programático.',
    discipline: 'movimiento',
    timeline: '6 A 10 SEMANAS',
    deliverables: [
      'Tipografía cinética y títulos de apertura',
      'Proyecciones escénicas en tiempo real',
      'Kits de animación programática y redes culturales',
    ],
  },
  {
    number: '04',
    title: 'DIRECCIÓN DE ARTE',
    description:
      'Producción de monografías impresas, señalética espacial, dirección de campañas culturales y colaboración curatorial.',
    discipline: 'arte',
    timeline: '8 A 20 SEMANAS',
    deliverables: [
      'Diseño editorial de catálogos y monografías',
      'Señalética arquitectónica y museográfica',
      'Dirección fotográfica y campañas de exhibición',
    ],
  },
];

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    code: 'MOD. 01',
    title: 'PROYECTO INTEGRAL LLAVE EN MANO',
    duration: '8 — 16 SEMANAS',
    description:
      'Desarrollo completo de identidad, archivo web o sistema expositivo con alcance cerrado, hitos semanales y documentación para tu equipo interno.',
    idealFor: 'MUSEOS, EDITORIALES Y ESTUDIOS DE ARQUITECTURA',
  },
  {
    code: 'MOD. 02',
    title: 'DIRECCIÓN DE BIENAL O FESTIVAL',
    duration: '3 — 6 MESES',
    description:
      'Acompañamiento continuo desde la conceptualización curatorial hasta el montaje final en sala, cartelería urbana y gráficas de transmisión.',
    idealFor: 'BIENALES, TEATROS Y CICLOS DE ARTE SONORO',
  },
  {
    code: 'MOD. 03',
    title: 'RETAINER DE DIRECCIÓN Y ARCHIVO',
    duration: 'CICLOS ANUALES',
    description:
      'Soporte mensual para mantenimiento de catálogo, publicación de nuevas muestras, supervisión de imprenta y actualización de piezas cinéticas.',
    idealFor: 'FUNDACIONES Y COLECCIONES PERMANENTES',
  },
];

export const METRICS: StudioMetric[] = [
  { target: 48, suffix: '+', label: 'INSTITUCIONES CULTURALES' },
  { target: 14, padZero: 2, label: 'PREMIOS Y DISTINCIONES', accent: true },
  { target: 7, padZero: 2, label: 'AÑOS INDEPENDIENTES' },
  { target: 3, padZero: 2, label: 'DISCIPLINAS, UN ESTUDIO' },
];

export const PROCESS_PHASES: ProcessPhase[] = [
  {
    phase: 'FASE 01',
    title: 'INVESTIGACIÓN Y ARCHIVO',
    description:
      'Inmersión curatorial, auditorías institucionales y mapeo estructural para definir un posicionamiento cultural preciso.',
    outputs: ['Auditoría de archivo histórico', 'Diagnóstico editorial', 'Arquitectura conceptual'],
    isAccent: true,
  },
  {
    phase: 'FASE 02',
    title: 'SISTEMA Y FORMA',
    description:
      'Arquitectura de grilla, reglas tipográficas y prototipos interactivos validados en impreso, escritorio y pantallas de sala.',
    outputs: ['Retículas suizas y escalas', 'Prototipos interactivos', 'Pruebas de color e imprenta'],
  },
  {
    phase: 'FASE 03',
    title: 'CÓDIGO Y MOVIMIENTO',
    description:
      'Ingeniería de producción, kits de movimiento cinético y documentación a largo plazo para equipos curatoriales.',
    outputs: ['Desarrollo frontend de alta velocidad', 'Componentes de movimiento', 'Manual operativo vivo'],
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    code: 'DIR. 01',
    name: 'LUCÍA VALDÉS',
    role: 'SOCIA FUNDADORA — IDENTIDAD Y TIPOGRAFÍA',
    studio: 'PALERMO, BUENOS AIRES',
    since: 'DESDE 2019',
    bio: 'Diseñadora gráfica con maestría en Basilea. Dirige sistemas de identidad institucional, diseño editorial y jerarquías tipográficas bilingües.',
    plateVariant: 6,
  },
  {
    code: 'DIR. 02',
    name: 'TOMÁS ECHEVERRÍA',
    role: 'SOCIO FUNDADOR — ARQUITECTURA DIGITAL',
    studio: 'SAN TELMO, BUENOS AIRES',
    since: 'DESDE 2019',
    bio: 'Especializado en archivos culturales de larga duración, motores de búsqueda curatorial e ingeniería frontend de latencia cero.',
    plateVariant: 7,
  },
  {
    code: 'DIR. 03',
    name: 'MATEO QUIROGA',
    role: 'DIRECTOR DE MOVIMIENTO CINÉTICO',
    studio: 'PALERMO, BUENOS AIRES',
    since: 'DESDE 2021',
    bio: 'Explora el cruce entre tipografía suiza, código generativo en tiempo real y escenografía audiovisual para teatros y festivales.',
    plateVariant: 8,
  },
  {
    code: 'DIR. 04',
    name: 'CLARA BEVILACQUA',
    role: 'DIRECTORA DE ARTE Y SEÑALÉTICA',
    studio: 'SAN TELMO, BUENOS AIRES',
    since: 'DESDE 2022',
    bio: 'Arquitecta y diseñadora gráfica enfocada en señalética museográfica, montaje de bienales y producción de monografías impresas.',
    plateVariant: 9,
  },
];

export const AWARDS: AwardItem[] = [
  { year: '2026', title: 'CERTAMEN ALPINO DE DISEÑO EDITORIAL — FINALISTA', project: 'KUNSTHALLE WINTERHAFEN', city: 'BASILEA' },
  { year: '2025', title: 'CÍRCULO TIPOGRÁFICO INTERNACIONAL — CERTIFICADO DE EXCELENCIA', project: 'EDITION ÜBERMASS', city: 'NUEVA YORK' },
  { year: '2024', title: 'MURO DE AFICHES — SELECCIÓN ANUAL', project: 'BÜHNE NORDKREUZ BERLIN', city: 'BERLÍN' },
  { year: '2024', title: 'PREMIO DISEÑO PORTEÑO — CATEGORÍA INSTITUCIONAL', project: 'ARCHIVO CASA DEL ASTILLERO 2024', city: 'BUENOS AIRES' },
  { year: '2023', title: 'ENCUENTRO IBÉRICO DE GRÁFICA — MENCIÓN', project: 'UMBRAL SONORO BARCELONA', city: 'MADRID' },
  { year: '2022', title: 'GALARDÓN EUROPEO DE SISTEMAS DE MARCA', project: 'MUSEO DEL PLATA CONTEMPORÁNEO', city: 'ESSEN' },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: 'reticulas-suizas-archivos-digitales',
    issue: 'ENSAYO N.º 01',
    category: 'TIPOGRAFÍA',
    title: 'RETÍCULAS SUIZAS PARA ARCHIVOS CULTURALES DE LARGA DURACIÓN',
    excerpt:
      'Por qué la disciplina modular de 12 columnas sigue siendo la herramienta más honesta para ordenar décadas de memoria curatorial en la web.',
    date: '14 DE MARZO DE 2026',
    readTime: '6 MIN DE LECTURA',
    author: 'Lucía Valdés',
    authorRole: 'Dirección Tipográfica — ATLAS',
    plateVariant: 0,
    pullQuote:
      'Una retícula no limita la expresión curatorial: le da un suelo firme sobre el cual cada obra puede respirar sin competir con la interfaz.',
    sections: [
      {
        heading: '01. EL ARCHIVO COMO ARQUITECTURA PÚBLICA',
        paragraphs: [
          'Cuando un museo o una fundación nos convoca para digitalizar cuarenta años de historia, el primer error habitual es tratar el archivo como una vidriera promocional efímera. Los sistemas pensados desde la moda visual envejecen en dieciocho meses y vuelven ilegibles los documentos que deberían preservar.',
          'En ATLAS partimos de una premisa inversa: la interfaz debe comportarse como una sala de archivo silenciosa. Tipografía monoespaciada para las fechas y signaturas, cuerpo condensado para los títulos institucionales y divisores de un píxel que separan el dato de la interpretación.',
        ],
      },
      {
        heading: '02. PROPORCIÓN ENTRE IMPRESO Y PANTALLA',
        paragraphs: [
          'El verdadero valor de una retícula suiza contemporánea aparece cuando conviven el pliego F4 pegado en la calle y la tabla navegable en una pantalla móvil. Al compartir las mismas relaciones modulares y escalas de jerarquía, el visitante reconoce la voz de la institución sin necesidad de ornamentos.',
          'Cada cifra numérica —años, salas, tiradas, coordenadas— se compone en figuras tabulares para que las columnas mantengan alineación vertical exacta incluso al filtrar cientos de entradas.',
        ],
      },
    ],
  },
  {
    slug: 'tipografia-cinetica-escena-contemporanea',
    issue: 'ENSAYO N.º 02',
    category: 'MOVIMIENTO',
    title: 'TIPOGRAFÍA CINÉTICA Y TIEMPO REAL EN ESPACIOS ESCÉNICOS',
    excerpt:
      'Cómo programar sistemas tipográficos capaces de responder a la música, el texto teatral y la arquitectura del auditorio sin perder legibilidad.',
    date: '22 DE ENERO DE 2026',
    readTime: '5 MIN DE LECTURA',
    author: 'Mateo Quiroga',
    authorRole: 'Movimiento Cinético — ATLAS',
    plateVariant: 3,
    pullQuote:
      'El movimiento en diseño cultural no es un adorno de transición: es ritmo tipográfico desplegado en la dimensión del tiempo.',
    sections: [
      {
        heading: '01. ELIMINAR EL RUIDO DECORATIVO',
        paragraphs: [
          'Buena parte de la gráfica audiovisual contemporánea confunde complejidad con exceso de efectos. En escenarios de gran formato —como la Bühne Nordkreuz en Berlín o el auditorio de Umbral Sonoro— el exceso visual compite con los intérpretes y agota la atención.',
          'Trabajamos con transiciones breves, curvas mecánicas precisas y contraste binario entre crema cálido, negro absoluto y acento bermellón. Cuando la letra se mueve sobre una grilla rígida, cada desplazamiento comunica intención dramática.',
        ],
      },
      {
        heading: '02. KITS OPERABLES POR EQUIPOS INTERNOS',
        paragraphs: [
          'No entregamos piezas cerradas de video para cada estreno. Entregamos sistemas parametrizados donde el equipo de comunicación de la sala ingresa título, fecha y horario, y obtiene automáticamente salidas calibradas para marquesina LED, afiche impreso y redes.',
        ],
      },
    ],
  },
  {
    slug: 'materialidad-impresa-y-pantalla',
    issue: 'ENSAYO N.º 03',
    category: 'ARCHIVOS',
    title: 'DE LA PIEDRA LITOGRÁFICA AL NAVEGADOR: TRADUCIR EL LIBRO DE ARTE',
    excerpt:
      'Notas sobre ritmo de lectura, márgenes generosos y velocidad de carga al diseñar catálogos digitales para editoriales independientes.',
    date: '09 DE NOVIEMBRE DE 2025',
    readTime: '7 MIN DE LECTURA',
    author: 'Tomás Echeverría',
    authorRole: 'Arquitectura Digital — ATLAS',
    plateVariant: 2,
    pullQuote:
      'La velocidad técnica también es una decisión estética: un catálogo que abre en 400 milisegundos respeta el tiempo del lector.',
    sections: [
      {
        heading: '01. HONRAR LA DOBLE PÁGINA',
        paragraphs: [
          'Al trabajar junto a Edition Übermass nos propusimos evitar el clásico carrusel genérico de comercio electrónico. Un libro de fotografía se experimenta en el paso de pliego, en la relación entre la mancha tipográfica del colofón y el vacío del margen.',
          'Diseñamos un visor de escritorio y móvil que respeta las proporciones reales del lomo y el corte, acompañado de fichas bibliográficas completas con papel, encuadernación e ISBN.',
        ],
      },
      {
        heading: '02. INFRAESTRUCTURA LIGERA Y DURADERA',
        paragraphs: [
          'Cada kilobyte innecesario aleja al archivo cultural de su público. Apostamos por compilación estática, tipografía de sistema optimizada y recursos vectoriales limpios que garantizan lectura fluida desde cualquier conexión.',
        ],
      },
    ],
  },
  {
    slug: 'senaletica-museos-rioplatenses',
    issue: 'ENSAYO N.º 04',
    category: 'EXHIBICIONES',
    title: 'SEÑALÉTICA SILENCIOSA PARA ARQUITECTURAS PATRIMONIALES',
    excerpt:
      'Criterios de orientación espacial, contraste cromático y diálogo con el hormigón, la madera y el ladrillo histórico en museos y fundaciones.',
    date: '18 DE SEPTIEMBRE DE 2025',
    readTime: '4 MIN DE LECTURA',
    author: 'Clara Bevilacqua',
    authorRole: 'Dirección de Arte y Señalética — ATLAS',
    plateVariant: 4,
    pullQuote:
      'La mejor señalética es la que guía el cuerpo por la sala sin obligar al ojo a descifrar un código innecesario.',
    sections: [
      {
        heading: '01. LEER EL EDIFICIO ANTES DE TRAZAR',
        paragraphs: [
          'Antes de elegir un cuerpo tipográfico o un material, recorremos el edificio en distintas horas de luz natural. Tanto en Dessau como en los galpones portuarios de Buenos Aires, la orientación espacial exige entender flujos, reflejos y distancias de lectura reales.',
          'Por eso preferimos monolitos exentos de chapa negra mate con tipografía crema y marcadores bermellón puntuales que indican bifurcaciones clave sin perforar muros históricos.',
        ],
      },
    ],
  },
  {
    slug: 'velocidad-y-permanencia-en-la-web',
    issue: 'ENSAYO N.º 05',
    category: 'ARCHIVOS',
    title: 'CONTRA LA OBSOLESCENCIA VISUAL: SITIOS ESTÁTICOS PARA MUSEOS',
    excerpt:
      'Manifiesto técnico sobre soberanía de datos, accesibilidad por teclado y mantenimiento a diez años vista para instituciones culturales.',
    date: '03 DE JULIO DE 2025',
    readTime: '6 MIN DE LECTURA',
    author: 'Tomás Echeverría',
    authorRole: 'Arquitectura Digital — ATLAS',
    plateVariant: 10,
    pullQuote:
      'Un sitio web cultural debería seguir funcionando con la misma precisión dentro de diez años, sin depender de modas ni plataformas opacas.',
    sections: [
      {
        heading: '01. ACCESIBILIDAD COMO PRINCIPIO ESTRUCTURAL',
        paragraphs: [
          'En ATLAS evaluamos cada interfaz con navegación estricta por teclado, contraste AA garantizado y respeto automático a las preferencias de movimiento reducido del sistema operativo.',
          'Lo que algunos llaman minimalismo extremo es, en realidad, responsabilidad cívica: hacer que el patrimonio cultural sea legible para cualquier persona en cualquier dispositivo.',
        ],
      },
    ],
  },
];

export const STUDIO_LOCATIONS = [
  {
    name: 'ESTUDIO PALERMO',
    address: 'HONDURAS 4882, BUENOS AIRES',
    postal: 'C1414 — CABA, ARGENTINA',
    hours: 'LUNES A VIERNES · 09:30 — 18:30 HS',
    focus: 'IDENTIDAD, TIPOGRAFÍA Y MOVIMIENTO',
  },
  {
    name: 'ESTUDIO SAN TELMO',
    address: 'DEFENSA 742, BUENOS AIRES',
    postal: 'C1065 — CABA, ARGENTINA',
    hours: 'LUNES A VIERNES · 10:00 — 19:00 HS',
    focus: 'ARCHIVOS DIGITALES, EDITORIAL Y SALA DE PRUEBAS',
  },
];

export const ARCHIVE_PLATES = [
  {
    code: 'FIG. 00 — ESTUDIO DE ARCHIVO',
    year: '2026',
  },
  {
    code: 'FIG. 01 — RETÍCULA MODULAR',
    year: '2025',
  },
  {
    code: 'FIG. 02 — TENSIÓN CINÉTICA',
    year: '2024',
  },
];
