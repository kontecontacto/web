// Casos reales. Se usan en la home y en las páginas de soluciones.

export interface Project {
  id: string;
  tags: string[];
  title: string;
  desc: string;
  folder: string;
  logo: string;
  colorLogo?: boolean;
  url?: string;
  mainImg: string;
  thumbs: string[];
}

export const PROJECTS: Project[] = [
  {
    id: 'flagship',
    tags: ['Gastronomía', 'Control de Inventario', 'App Integral'],
    title: 'Inventario Multi-Sede: FlagShip',
    desc: 'Una <strong>app de inventario</strong> diseñada para gestionar los utensilios y equipamiento en cientos de cafeterías por todo Estados Unidos. Escalabilidad total y sincronización en tiempo real.',
    folder: 'FlagShip',
    logo: 'logo.png',
    mainImg: '1.png',
    thumbs: ['Captura de pantalla 2026-04-01 124439.png', 'Captura de pantalla 2026-04-01 124448.png'],
  },
  {
    id: 'montelimar',
    tags: ['Manufactura', 'Gestión de Lotes'],
    title: 'Aplicación Integral de Producción: Montelimar',
    desc: 'Un sistema integral para la <strong>gestión de procesos</strong> y <strong>control de temperatura</strong>. Permite a los operarios saber qué fabricar, controlar las variables de la <strong>cámara de curado</strong> y lotes, mientras los jefes visualizan dashboards de rendimiento en tiempo real sin perder datos en papel.',
    folder: 'Montelimar',
    logo: 'logo.png',
    colorLogo: true,
    mainImg: '1.png',
    thumbs: ['image copy.png', 'image copy 2.png'],
  },
  {
    id: 'recomotor',
    tags: ['Logística Autopartes', 'Control de Stock Automotriz'],
    title: 'Software de Inventario Dinámico: Recomotor',
    desc: 'Una plataforma para la <strong>trazabilidad de recambios</strong> e inventariado de cada vehículo mediante escáner. Cualquier empleado puede registrar trazabilidad actualizando el flujo de entrada y salida, asegurando una gestión total del <strong>stock de talleres</strong>.',
    folder: 'Recomotor',
    logo: 'logo.png',
    mainImg: '1.png',
    thumbs: ['Untitled design (2).png', 'Untitled design (3).png'],
  },
  {
    id: 'gym',
    tags: ['Salud & Fitness', 'Planificador de Rutinas'],
    title: 'App Integral para Entrenadores',
    desc: 'Un <strong>dashboard de seguimiento de clientes</strong> para entrenadores deportivos. Control absoluto y <strong>gestión de pagos recurrentes</strong>, asignación de rutinas personalizadas, centralizando historiales y ahorrando un 80% del tiempo organizativo manual.',
    folder: 'Gestion Gym -Entrenador personal',
    logo: 'logo.png',
    mainImg: '1.png',
    thumbs: ['Captura de pantalla 2026-03-31 181347.png', 'Captura de pantalla 2026-03-31 181353.png', 'Captura de pantalla 2026-03-31 181404.png'],
  },
  {
    id: 'hefe',
    tags: ['Agroindustria', 'Gestión de Materia Prima'],
    title: 'Hefe: ERP de Automatización Agrícola',
    desc: 'De caos logístico a control maestro. Los operarios visualizan en piso la <strong>escalabilidad de recetas industriales</strong>, el sistema computa el alta de las <strong>órdenes de producción y stock</strong> automáticamente, actuando como un <strong>ERP a medida</strong> 100% digitalizado.',
    folder: 'Hefe - Planta fertilizantes',
    logo: 'logo.png',
    mainImg: '1.png',
    thumbs: ['Captura de pantalla 2026-03-31 175019.png', 'Captura de pantalla 2026-03-31 175208.png', 'Captura de pantalla 2026-03-31 175213.png'],
  },
  {
    id: 'constructoras',
    tags: ['Construcción', 'Flujo de Caja'],
    title: 'Gestor Financiero Constructoras',
    desc: 'Sistema de alta capacidad para la auditoría y el <strong>control de presupuestos de obra</strong>. Un robusto <strong>dashboard financiero</strong> donde se supervisan gastos de proveedores, flujos de pagos y el índice de <strong>rentabilidad por proyecto</strong>.',
    folder: 'Gestor Financiero Constructoras',
    logo: 'logo.png',
    mainImg: '1.png',
    thumbs: ['Captura de pantalla 2026-03-31 190931.png', 'Captura de pantalla 2026-03-31 190950.png'],
  },
  {
    id: 'generacliente',
    tags: ['Inteligencia Artificial', 'Captación B2B', 'SaaS'],
    title: 'Captación de Leads con IA: GeneraCliente',
    desc: 'Plataforma <strong>SaaS de prospección B2B</strong> que cruza Google Maps, webs corporativas y redes sociales para encontrar clientes potenciales. Su <strong>IA califica cada empresa</strong>, identifica al decisor con datos verificados y redacta el primer mensaje listo para enviar por email, WhatsApp o LinkedIn.',
    folder: 'GeneraCliente',
    logo: 'logo.png',
    colorLogo: true,
    url: 'https://generacliente.com',
    mainImg: '1.webp',
    thumbs: ['2.webp', '3.webp'],
  },
  {
    id: 'conpase',
    tags: ['Reservas & Pagos', 'Entradas con QR', 'SaaS'],
    title: 'Reservas con Cobro y Pase QR: Conpase',
    desc: 'Sistema de <strong>reservas con pago por adelantado</strong> mediante un único enlace pensado para clases, talleres, citas y eventos. Elimina los plantones cobrando con Stripe o Mercado Pago y entrega al instante un <strong>pase digital con código QR</strong> sin que el cliente tenga que descargar apps ni crear cuenta.',
    folder: 'Conpase',
    logo: 'logo.svg',
    colorLogo: true,
    url: 'https://conpase.com',
    mainImg: '1.webp',
    thumbs: ['2.webp', '3.webp'],
  },
  {
    id: 'clubargento',
    tags: ['Comunidad & Beneficios', 'Carnet QR Dinámico', 'Plataforma Web'],
    title: 'Comunidad y Beneficios: Club Argento',
    desc: 'Plataforma web para la <strong>comunidad de argentinos en España</strong> con mapa interactivo de negocios verificados, rankings, juntadas, peñas y guías. Incluye un <strong>carnet digital de socio con QR dinámico</strong> que rota cada 30 segundos para canjear descuentos reales en comercios adheridos.',
    folder: 'ClubArgento',
    logo: 'logo.svg',
    colorLogo: true,
    url: 'https://clubargento.es',
    mainImg: '1.webp',
    thumbs: ['2.webp', '3.webp'],
  },
  {
    id: 'entrenofirme',
    tags: ['App Móvil iOS & Android', 'Fitness & Entrenamiento', 'PWA + Coach'],
    title: 'App de Entrenamiento Multi-Deporte: EntrenoFirme',
    desc: 'App móvil y panel de entrenador para <strong>planificar gimnasio, running, ciclismo y natación</strong> en un solo lugar. Incluye <strong>guía de voz en tiempo real</strong> (Juanchi), registro de series y cargas sin conexión, biblioteca con más de 1.350 ejercicios en vídeo y analítica semanal de progreso.',
    folder: 'EntrenoFirme',
    logo: 'logo.svg',
    colorLogo: true,
    url: 'https://entrenofirme.konte.es',
    mainImg: '1.webp',
    thumbs: ['2.webp', '3.webp'],
  },
];

export const projectById = (id: string) => PROJECTS.find((p) => p.id === id);
