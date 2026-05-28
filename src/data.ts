import { PartnerCompany, Project, TeamMember, NewsArticle, GalleryItem } from "./types";

export const PARTNERS_DATA: PartnerCompany[] = [
  {
    id: "wcubo",
    name: "WCubo",
    logo: "W³",
    shortDesc: "Líderes en ingeniería de software, automatización empresarial e infraestructura de datos robusta.",
    longDesc: "WCubo es una consultora y casa de desarrollo tecnológica chilena especializada en transformar procesos complejos en arquitecturas de software fluidas, seguras y altamente escalables. Con años de experiencia en automatización de flujos empresariales, bases de datos masivas e integraciones de nivel corporativo, WCubo diseña y despliega tanto backends robustos como sistemas empresariales a la medida de la industria local chilena, incluyendo minería, agricultura inteligente y servicios de TI de alto estándar.",
    leadPerson: "Iván Leal",
    role: "Director de Informática y Sistemas",
    specialties: [
      "Arquitectas de Software Empresarial",
      "Bases de Datos & Big Data",
      "Desarrollo Backend y APIs",
      "Sistemas Inteligentes de Control",
      "Integraciones legacy e IoT"
    ],
    projectsCount: 14,
    featuredQuote: "El trabajo deja de ser trabajo cuando haces lo que te gusta y das vida a sistemas de gran escala con tu propia dedicación.",
    contactEmail: "contacto@wcubo.cl",
    bgColorCss: "bg-indigo-50 border-indigo-100 text-indigo-700",
    textColorCss: "text-indigo-900"
  },
  {
    id: "virtualizar",
    name: "Virtualizar +",
    logo: "V+",
    shortDesc: "Pioneros en la visualización arquitectónica 3D, Realidad Virtual (VR) y Realidad Aumentada (AR).",
    longDesc: "Virtualizar+ es un estudio de vanguardia enfocado en fusionar la arquitectura física con la espacialidad digital. A través de tecnologías inmersivas de punta, desarrollan recorridos fotorrealistas en Realidad Virtual, aplicaciones interactivas en Realidad Aumentada y gemelos digitales de alta precisión. Su experiencia abarca el sector inmobiliario de alta gama, la conservación digital del patrimonio nacional y el diseño de espacios pedagógicos interactivos que potencian el aprendizaje experimental a nivel escolar e industrial.",
    leadPerson: "Philippe Sapiains",
    role: "Licenciado en Arquitectura & Director Creativo",
    specialties: [
      "Renderizado 3D Fotorrealista",
      "Recorridos Inmersivos en Realidad Virtual",
      "Aplicaciones de Realidad Aumentada",
      "Gemelos Digitales y BIM",
      "Gamificación de Entornos Educativos"
    ],
    projectsCount: 19,
    featuredQuote: "Actualmente estamos centrados en entregar soluciones que trasciendan la pantalla, buscando un impacto real que aporte de verdad al desarrollo turístico, educacional y social nacional.",
    contactEmail: "psapiains@virtualizar.cl",
    bgColorCss: "bg-amber-50 border-amber-100 text-amber-700",
    textColorCss: "text-amber-900"
  },
  {
    id: "ecoserena",
    name: "EcoSerena",
    logo: "ES",
    shortDesc: "Consultores en sustentabilidad aplicada, mitigación de impacto ambiental y economía verde.",
    longDesc: "EcoSerena es una iniciativa nacida en el seno de INTILAB en la Región de Coquimbo para liderar la transición ecológica de las pymes y la industria nortina. Se especializan en el diseño de estrategias sustentables con arraigo local, audición de eficiencia hídrica y energética, modelado bioclimático de edificaciones y el desarrollo de iniciativas de economía circular que permiten aprovechar los subproductos locales de la agroindustria y la pesca, transformando el pasivo ambiental en activos de alto valor.",
    leadPerson: "Dra. Constanza Rojas",
    role: "Directora de Sustentabilidad & Bioclimática",
    specialties: [
      "Optimización de Recursos Hídricos",
      "Auditorías de Eficiencia Energética",
      "Arquitectura y Diseño Bioclimático",
      "Proyectos de Economía Circular nortinos",
      "Evaluación de Impacto Ecológico"
    ],
    projectsCount: 8,
    featuredQuote: "La innovación nortina debe ser sustentable por definición. La escasez hídrica del Elqui no es un límite, sino el mayor catalizador de la creatividad de nuestro equipo.",
    contactEmail: "crojas@ecoserena.cl",
    bgColorCss: "bg-emerald-50 border-emerald-100 text-emerald-700",
    textColorCss: "text-emerald-900"
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: "eficiencia-hidrica",
    title: "Plataforma de Optimización Hídrica Elqui-IoT",
    subtitle: "Gestión inteligente y monitoreo en tiempo real de caudales hídricos agrícolas.",
    description: "Sistema integral que combina sensores IoT instalados en canales del Valle del Elqui con un potente backend predictivo para optimizar la distribución de agua agrícola frente a la sequía extrema.",
    fullStory: "Frente a la crisis hídrica de la Región de Coquimbo, INTILAB propició un esfuerzo conjunto. WCubo desarrolló la arquitectura de software basada en la nube, el sistema de ingestión de telemetría y un motor matemático conectado con microcontroladores que envían lecturas de caudales cada 2 minutos. EcoSerena proveyó la asesoría de suelo y modelado agronómico. Hoy, esta plataforma permite a las comunidades de regantes del Elqui predecir mermas por evaporación y administrar de manera equitativa y transparente el recurso, logrando un ahorro comprobado del 18% en el consumo hídrico.",
    category: "Sustentabilidad",
    impactMetric: {
      value: "18%",
      label: "Ahorro Hídrico Comprobado"
    },
    partnerId: "wcubo",
    technologies: ["React", "Express", "Node.js", "IoT Sensors", "PostgreSQL", "Predictive Analytics"],
    imageUrl: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800",
    featured: true
  },
  {
    id: "metaverso-valpo",
    title: "Metaverso Patrimonial Cerros de Valparaíso",
    subtitle: "Recorridos fotogramétricos inmersivos y accesibilidad universal virtual.",
    description: "Reconstrucción digital 3D hiperrealista de los ascensores e hitos arquitectónicos más emblemáticos de los cerros de Valparaíso para turismo inmersivo internacional de alta calidad y archivo histórico.",
    fullStory: "Ubicando la sede de este proyecto en el Edificio T de la Universidad Técnica Federico Santa María en Valparaíso, Virtualizar+ empleó drones de alta gama con escáneres LiDAR para recrear tridimensionalmente secciones de los cerros Alegre y Concepción con precisión milimétrica. WCubo diseñó una plataforma web ágil para que estos mundos pesados puedan consumirse con baja latencia en navegadores normales y visores VR móviles de bajo costo. Este proyecto acerca la mística porteña a personas con movilidad reducida y promociona la riqueza histórica de Chile a nivel global.",
    category: "VR & Arquitectura",
    impactMetric: {
      value: "1.2mm",
      label: "Precisión de Escaneo LiDAR"
    },
    partnerId: "virtualizar",
    technologies: ["LiDAR", "WebXR", "Three.js", "Blender", "BIM Models", "AWS Cloudfront"],
    imageUrl: "https://images.unsplash.com/photo-1590001155093-a3c66ab0c3ff?auto=format&fit=crop&q=80&w=800",
    featured: true
  },
  {
    id: "suite-agrominera",
    title: "Suite Cloud Inteligente AgroMinera (WCubo Link)",
    subtitle: "Sistemas de optimización de operaciones logísticas ERP/CRM costeros.",
    description: "Una suite de ERP modular, ágil y de rápido despliegue desarrollada en Chile pensando específicamente en las trabas burocráticas y geográficas de pymes mineras y agroexportadoras de la provincia.",
    fullStory: "La mayoría de los sistemas empresariales extranjeros están saturados de funcionalidades inútiles y consumen flujos de red inviables en terrenos agrestes. WCubo diseñó una suite tecnológica de datos ultraligeros que funciona offline de forma intermitente, sincro-optimizada en cuanto vuelve el enlace satelital o móvil. Desarrollada de la mano del equipo de informática de WCubo en La Serena, esta suite ha facilitado la digitalización de 45 cooperativas agrícolas chilenas que antes dependían de cuadernos físicos de papel.",
    category: "Software",
    impactMetric: {
      value: "+45",
      label: "Empresas Cooperativas Digitalizadas"
    },
    partnerId: "wcubo",
    technologies: ["TypeScript", "PWA Offline Engine", "PostgreSQL", "Node.js", "Excel Sync Services"],
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    featured: false
  },
  {
    id: "domo-bioclimatico",
    title: "Domo Educativo Ecológico Multidimensional",
    subtitle: "Aulas STEM autosustentables de construcción rápida y simulación pedagógica.",
    description: "Diseño y prototipo constructivo de aulas en domo con materiales reciclados locales, bioclima termal pasivo y simuladores interactivos de Realidad Virtual integrados para escuelas rurales.",
    fullStory: "Uniendo la sabiduría medioambiental de EcoSerena con las destrezas espaciales de Virtualizar+, este proyecto ha dado vida a un modelo arquitectónico sustentable. EcoSerena diseñó el aislamiento utilizando cáscaras comprimidas de uvas locales (descarte vitivinícola regional del Elqui) brindando un aislamiento térmico sin precedentes. Virtualizar+ modeló el interior en VR para simular corrientes de viento y creó el sistema educativo de Realidad Virtual para capacitar de forma remota a los constructores de comunidades rurales. Es un estándar de innovación económica, circular y social.",
    category: "Social & Educativo",
    impactMetric: {
      value: "100%",
      label: "Material Orgánico Reciclado"
    },
    partnerId: "virtualizar",
    technologies: ["VR Pedagogía", "Diseño Bioclimático", "Aislamiento Orgánico", "Simulación Térmica"],
    imageUrl: "https://images.unsplash.com/photo-1510519138101-570d1dca3d66?auto=format&fit=crop&q=80&w=800",
    featured: true
  },
  {
    id: "desafio-coquimbo",
    title: "Red Cielos Abiertos Coquimbo - Astroturismo 3D",
    subtitle: "Preservación del cielo nocturno y fomento turístico mediante domos virtuales.",
    description: "Una iniciativa conjunta de astropedagogía que mapea los observatorios turísticos de la Región de Coquimbo, sumando simuladores interactivos tridimensionales del cosmos.",
    fullStory: "La Región de Coquimbo posee los cielos más limpios del planeta, pero la contaminación lumínica y la falta de material educativo restrictivo dificultan el acceso equitativo. INTILAB impulsó una red donde mediante visores inmersivos, estudiantes de comunas costeras vulnerables pueden realizar paseos espaciales interactivos de constelaciones capturadas por supertelescopios de la región. El software corre sobre la infraestructura optimizada de WCubo, mientras que la dirección del modelado visual 3D estuvo a cargo de Virtualizar+.",
    category: "Social & Educativo",
    impactMetric: {
      value: "+12k",
      label: "Estudiantes Locales Impactados"
    },
    partnerId: "virtualizar",
    technologies: ["3D Web Engine", "WebGL", "Space Coordinates Mapping", "Astronomy Databases"],
    imageUrl: "https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?auto=format&fit=crop&q=80&w=800",
    featured: false
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "director-cristian",
    name: "Claudio Aguilera Diaz",
    role: "Director General & Fundador de INTILAB",
    companyName: "INTILAB",
    bio: "Visionario, mentor de innovación y académico de vasta trayectoria regional. Ha dedicado los últimos 15 años a impulsar la vinculación real entre la academia, el talento emprendedor joven y la empresa privada en las regiones de Coquimbo y Valparaíso.",
    avatarSeed: "claudio"
  },
  {
    id: "lead-ivan",
    name: "Iván Leal",
    role: "Director de Informática y Sistemas - Socio Fundador WCubo",
    companyName: "WCubo",
    bio: "Ingeniero especialista en bases de datos relacionales, arquitecturas de software distribuidas y APIs robustas. Convencido de que la comodidad y un excelente clima laboral son los mejores propiciadores de la genialidad técnica.",
    avatarSeed: "ivan"
  },
  {
    id: "lead-philippe",
    name: "Philippe Sapiains",
    role: "Licenciado en Arquitectura - Co-Fundador de Virtualizar +",
    companyName: "Virtualizar +",
    bio: "Pionero chileno en la aplicación de tecnologías de realidad extendida (XR) y LiDAR al modelaje arquitectónico y reconstructivo patrimonial. Apasionado por crear herramientas inmersivas que enriquezcan la educación y la inclusión.",
    avatarSeed: "philippe"
  },
  {
    id: "lead-constanza",
    name: "Dra. Constanza Rojas",
    role: "Coordinadora de Alianza Ecológica - EcoSerena",
    companyName: "EcoSerena",
    bio: "Doctora en Ingeniería Ambiental. Con un fuerte enfoque en el desarrollo de metodologías circulares de manufactura que adapten el poder del ecosistema para dar soluciones con nula huella climática en zonas de estrés hídrico.",
    avatarSeed: "constanza"
  }
];

export const NEWS_DATA: NewsArticle[] = [
  {
    id: "news-usm-valpo",
    title: "INTILAB consolida oficina en el Edificio T de la Universidad Santa María de Valparaíso",
    summary: "Nuestra consolidación en el polo universitario de Valparaíso permitirá acelerar prototipos de Realidad Inmersiva y Sistemas Inteligentes vinculando estudiantes de ingeniería.",
    fullText: "INTILAB ha formalizado la apertura de su espacio de co-creación en el mismísimo e histórico Edificio T, de la emblemática Casa Central de la Universidad Técnica Federico Santa María en Valparaíso (Avda. España #1680). Este hito representa un puente inmediato para incorporar tesistas e ingenieros con extraordinario potencial técnico para cooperar con las empresas filiales WCubo y Virtualizar+. Philippe Sapiains, cofundador de Virtualizar+, recalcó que la cercanía inmediata a los laboratorios facilitará el testing directo de herramientas WebXR aplicadas a la educación local chilena.",
    date: "2026-05-15",
    category: "Institucional",
    imageUrl: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=600",
    readTime: "4 min de lectura"
  },
  {
    id: "news-iot-caudal",
    title: "Lanzamiento piloto de Elqui-IoT: Monitoreo hídrico de precisión en el Valle de Elqui",
    summary: "Una solución real de hardware cooperativo chileno y software robusto para mitigar de manera inteligente el impacto de la catástrofe climática en la agricultura local.",
    fullText: "Tras intensos meses de desarrollo y calibración, las empresas de INTILAB en conjunto con la Asociación de Canalistas del Río Elqui han encendido los primeros 12 nodos de telemetría IoT. El software del servidor, construido por el equipo liderado por Iván Leal de WCubo, está procesando eficientemente miles de métricas de flujo volumétrico hídrico por hora. La Dra. Constanza Rojas de EcoSerena precisó que ‘estamos devolviendo la tranquilidad a pequeños parceleros mediante la democratización de la información. Saber con exactitud cuánta agua corre, reduce el estrés de gestión y elimina las sospechas de pérdidas innecesarias.’",
    date: "2026-04-22",
    category: "Tecnología",
    imageUrl: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=600",
    readTime: "5 min de lectura"
  },
  {
    id: "news-render-vr-tourist",
    title: "La visualización 3D cobra fuerza en el turismo y desarrollo educacional regional",
    summary: "Se prevé una masificación en el uso de gemelos arquitectónicos digitales para museos y centros patrimoniales costeados por fondos estatales e iniciativas privadas.",
    fullText: "Philippe Sapiains compartió perspectivas cruciales sobre la creciente demanda de renders arquitectónicos e interfaces inmersivas 3D de alta gama tras el confinamiento y la virtualización global. Hoy en día, los museos regionales chilenos, las corporaciones municipales turísticas e inmobiliarias del norte están buscando soluciones interactivas que trasciendan la tradicional foto 2D. Con un incremento del fomento del turismo en la Región de Coquimbo, las maquetas de realidad virtual diseñadas por Virtualizar+ integradas con las API de alta disponibilidad programadas por WCubo, se perfilan como el principal estándar tecnológico del sector.",
    date: "2026-03-10",
    category: "Ecosistema",
    imageUrl: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&q=80&w=600",
    readTime: "3 min de lectura"
  }
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Laboratorio de Escaneo LiDAR en Valparaíso",
    category: "Prototipos",
    description: "Equipo técnico de Virtualizar+ calibrando escáneres láser terrestres para el modelado patrimonial.",
    imageUrl: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "gal-2",
    title: "Taller Abierto de Cocreación Tecnológica",
    category: "Talleres",
    description: "Emprendedores locales y desarrolladores de software de WCubo debatiendo arquitecturas de datos ágiles.",
    imageUrl: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "gal-3",
    title: "Oficina INTILAB en Edificio T - USM",
    category: "Sedes",
    description: "Frente al mar, nuestras instalaciones dentro de la Universidad Técnica Federico Santa María.",
    imageUrl: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "gal-4",
    title: "Hito de Entrega Nodos Canales de Elqui",
    category: "Eventos",
    description: "Pequeños agricultores e ingenieros de EcoSerena reunidos calibrando estaciones hídricas autogestionadas.",
    imageUrl: "https://images.unsplash.com/photo-1504274066651-8d31a536b11a?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "gal-5",
    title: "Casco de VR y Prototipo de Educación Inmersiva",
    category: "Prototipos",
    description: "Demo de simulación espacial en escuelas de Coquimbo para astroturismo.",
    imageUrl: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&q=80&w=800"
  }
];
