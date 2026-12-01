import {
  AlarmClock,
  BadgeCheck,
  BarChart3,
  Bell,
  Box,
  Brain,
  CalendarDays,
  ChefHat,
  CircleDollarSign,
  ClipboardX,
  CreditCard,
  Handshake,
  HandHeart,
  Hourglass,
  LayoutGrid,
  MonitorSmartphone,
  Package,
  QrCode,
  Receipt,
  RefreshCw,
  ScanLine,
  ShieldAlert,
  ShieldCheck,
  SplitSquareHorizontal,
  Star,
  Store,
  Timer,
  TrendingUp,
  Users,
  UtensilsCrossed,
  Wallet,
  WifiOff,
  Wrench,
  Zap,
  type LucideIcon,
} from 'lucide-react'

export type NavLink = { label: string; href: string }

export const navLinks: NavLink[] = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Problema', href: '#problema' },
  { label: 'Solución', href: '#solucion' },
  { label: 'Cómo funciona', href: '#como-funciona' },
  { label: 'Beneficios', href: '#beneficios' },
  { label: 'Funcionalidades', href: '#funcionalidades' },
  { label: 'Toqui', href: '#toqui' },
  { label: 'Seguridad', href: '#seguridad' },
  { label: 'Planes', href: '#planes' },
  { label: 'Preguntas', href: '#preguntas' },
  { label: 'Contacto', href: '#contacto' },
]

export const heroBadges = ['Sin apps', 'Sin equipos', 'Listo en un día']

export type InfoItem = {
  title: string
  value?: string
  description: string
  icon: LucideIcon
}

export const problems: InfoItem[] = [
  {
    title: 'Comandas en papel ilegibles o perdidas',
    value: 'Papel',
    description:
      'En hora punta la letra se entiende a medias y las comandas se traspapelan entre la sala y la cocina.',
    icon: ClipboardX,
  },
  {
    title: 'Largas esperas para pedir y para pagar',
    value: 'Espera',
    description:
      'El cliente levanta la mano una y otra vez: primero para pedir, luego para la cuenta y al final para pagar.',
    icon: Hourglass,
  },
  {
    title: 'Errores en los platos y la caja que no cuadra',
    value: 'Errores',
    description:
      'Platos cambiados, pedidos repetidos y un cierre de caja que toma horas y nunca termina de cuadrar.',
    icon: Receipt,
  },
  {
    title: 'Pagos con capturas falsas de Yape',
    value: 'Fraude',
    description:
      'Una captura de pantalla no es un pago. Verificar cada transferencia a mano quita tiempo y deja huecos.',
    icon: ShieldAlert,
  },
]

export const comparison = {
  japan: {
    title: 'Modelo japonés',
    points: [
      'La tecnología reemplaza al mesero',
      'Tablets y robots en cada mesa',
      'El pago se hace en caja',
    ],
  },
  altoque: {
    title: 'AlToque en el Perú',
    points: [
      'La tecnología libera al mesero',
      'Solo el celular del cliente',
      'Pago con Yape o Plin desde la mesa',
    ],
  },
  quote:
    'En Japón la tecnología reemplaza al mesero; en Perú lo libera para que atienda mejor.',
}

export type Step = { title: string; description: string; icon: LucideIcon }

export const steps: Step[] = [
  {
    title: 'Escanea',
    description: 'El comensal escanea el QR de la mesa que habilitó el mesero, sin descargar nada.',
    icon: ScanLine,
  },
  {
    title: 'Pide',
    description: 'Elige sus platos, marca alergias y puede modificar el pedido antes de pagar.',
    icon: UtensilsCrossed,
  },
  {
    title: 'Cocina',
    description: 'El pedido llega al instante a la pantalla de cocina.',
    icon: ChefHat,
  },
  {
    title: 'Sirve',
    description: 'El mesero recibe el aviso y lleva el plato.',
    icon: Bell,
  },
  {
    title: 'Paga',
    description:
      'Paga con Yape, Plin o tarjeta. Caja confirma los pagos con Yape y Plin.',
    icon: Wallet,
  },
]

export type Slide = {
  title: string
  description: string
  image: string
  alt: string
  mobileImage?: string
}

export const slides: Slide[] = [
  {
    title: 'Vista del comensal',
    description: 'Carta digital por categorías y pedido desde el celular.',
    image: '/images/vista-comensal-demo.webp',
    alt: 'Carta de demostración de AlToque con categorías y platos de ceviche',
  },
  {
    title: 'Vista del mesero',
    description: 'Panel de mesas con el estado de cada pedido en tiempo real.',
    image: '/images/vista-mesero-demo.webp',
    alt: 'Panel de demostración del mesero con el aviso de un pedido nuevo y mesas que requieren atención',
  },
  {
    title: 'Vista de cocina',
    description: 'Pedidos por estado en modo TV, con tiempos de espera y avisos de alergias.',
    image: '/images/vista-cocina-demo.webp',
    alt: 'Modo TV de la cocina de demostración con pedidos en preparación y una alerta de alergia',
  },
  {
    title: 'Vista del dueño',
    description: 'Ventas del día, pedidos, estado de mesas y pagos por método. Captura con datos de demostración.',
    image: '/images/vista-dueno-demo.webp',
    alt: 'Panel del dueño de AlToque con las ventas y los pedidos del día',
    mobileImage: '/images/vista-dueno-demo-360.webp',
  },
]

export type BenefitGroup = {
  id: string
  label: string
  title: string
  icon: LucideIcon
  items: string[]
}

export const benefits: BenefitGroup[] = [
  {
    id: 'dueno',
    label: 'Dueño',
    title: 'Más control, menos pérdidas',
    icon: Store,
    items: [
      'Sigue la actividad en hora punta',
      'Personaliza tu panel y exporta los datos a CSV',
      'Comandas digitales para reducir errores',
      'Yape y Plin verificados con IA y confirmados por tu caja',
      'Revisa los cobros y el cierre del día',
      'Control del local desde el celular',
    ],
  },
  {
    id: 'comensal',
    label: 'Comensal',
    title: 'Pide y paga a su ritmo',
    icon: Users,
    items: [
      'Pide desde una mesa habilitada o para llevar desde el mostrador',
      'Sigue el estado de su pedido',
      'Modifica su pedido antes de pagar',
      'Paga con Yape desde la mesa',
      'Recibe su boleta de prueba por correo',
      'Califica la atención',
    ],
  },
  {
    id: 'mesero',
    label: 'Mesero',
    title: 'Menos carreras, mejor trato',
    icon: HandHeart,
    items: [
      'Menos carreras entre sala y cocina',
      'Panel de mesas siempre actualizado',
      'Habilita cada mesa antes de recibir pedidos',
      'Rol de anfitrión, no de tomador de pedidos',
    ],
  },
  {
    id: 'caja',
    label: 'Caja',
    title: 'Revisa los cobros en un solo panel',
    icon: Wallet,
    items: [
      'Registra cobros en efectivo y con tarjeta',
      'Confirma Yape y Plin con la ayuda de Toqui',
      'Cierra las cuentas y revisa el cuadre del día',
    ],
  },
]

export type Feature = {
  id: string
  title: string
  description: string
  tags: string[]
  icon: LucideIcon
  comingSoon?: boolean
}

export const features: Feature[] = [
  {
    id: 'carta-qr',
    title: 'Carta QR sin app',
    description: 'Escanea el QR de la mesa para pedir ahí o el QR del mostrador para pedir para llevar. Los pedidos para llevar se pagan antes de pasar a cocina.',
    tags: ['qr', 'menu', 'carta', 'navegador', 'mesa', 'para llevar', 'mostrador'],
    icon: QrCode,
  },
  {
    id: 'editar-pedido',
    title: 'Modifica tu pedido antes de pagar',
    description: 'El comensal puede cambiar su pedido antes de hacer el pago.',
    tags: ['editar', 'cambiar', 'modificar', 'pedido', 'pago'],
    icon: Receipt,
  },
  {
    id: 'personalizacion',
    title: 'Personalización y alergias',
    description: 'Sin cebolla, término de la carne o alergias marcadas y visibles para cocina.',
    tags: ['alergia', 'alergeno', 'notas', 'personalizar', 'ingredientes'],
    icon: ShieldCheck,
  },
  {
    id: 'kds',
    title: 'Cocina por plato y modo TV',
    description: 'Cocina ve los avisos de alergias, cambia o deshace el estado de cada plato y puede usar el modo TV. Las bebidas envasadas pasan solas a «listo».',
    tags: ['cocina', 'kds', 'chef', 'comanda', 'pantalla', 'tiempo real'],
    icon: ChefHat,
  },
  {
    id: 'panel-mesero',
    title: 'Panel del mesero',
    description: 'El mesero habilita la mesa antes de que entren pedidos. Una foto del QR de una mesa cerrada no sirve para pedir. El panel avisa cuando un plato está listo.',
    tags: ['mesero', 'mesas', 'avisos', 'notificaciones', 'servir'],
    icon: LayoutGrid,
  },
  {
    id: 'modo-mixto',
    title: 'Modo mixto',
    description: 'El mesero también puede tomar pedidos por el cliente que prefiere no usar el QR.',
    tags: ['mixto', 'mesero', 'tradicional', 'atencion', 'adultos mayores'],
    icon: Handshake,
  },
  {
    id: 'pagos',
    title: 'Pago con Yape/Plin/tarjeta',
    description: 'Cobra desde la mesa. Los pagos con tarjeta se confirman cuando avisa el procesador de pagos.',
    tags: ['pago', 'yape', 'plin', 'tarjeta', 'visa', 'cobro'],
    icon: CreditCard,
  },
  {
    id: 'pago-verificado',
    title: 'Yape y Plin verificados con IA y confirmados por tu caja',
    description: 'El cliente sube su captura, Toqui lee el monto y el número de operación, y caja confirma con un toque. El sistema rechaza números de operación repetidos.',
    tags: ['verificado', 'fraude', 'captura', 'seguridad', 'yape'],
    icon: BadgeCheck,
  },
  {
    id: 'boleta',
    title: 'Boletas electrónicas en modo de prueba',
    description: 'Las boletas de prueba se envían por correo. La emisión ante SUNAT se activa al salir a producción.',
    tags: ['sunat', 'boleta', 'comprobante', 'correo'],
    icon: Receipt,
  },
  {
    id: 'panel-caja',
    title: 'Panel de caja',
    description: 'Registra cobros en efectivo y con tarjeta, confirma Yape y Plin, cierra cuentas y revisa el cuadre del día.',
    tags: ['caja', 'efectivo', 'tarjeta', 'yape', 'plin', 'cierre', 'cuadre'],
    icon: Wallet,
  },
  {
    id: 'stock-dia',
    title: 'Stock del día y platos agotados',
    description: 'El dueño fija cuántas porciones hay. Al acabarse, el plato se bloquea solo.',
    tags: ['stock del dia', 'agotado', 'stock', 'carta', 'porciones'],
    icon: CalendarDays,
  },
  {
    id: 'panel-dueno',
    title: 'Panel personalizable del dueño',
    description: 'Consulta ventas, pedidos, ticket promedio, hora pico, tiempos de atención y un mapa de calor de mesas. Elige qué ver y exporta los datos a CSV.',
    tags: ['dueno', 'ventas', 'reportes', 'dashboard', 'hora pico', 'csv', 'mapa de calor'],
    icon: BarChart3,
  },
  {
    id: 'demanda',
    title: 'Predicción de demanda por plato',
    description: 'Consulta cuánto se espera vender de cada plato y recibe una sugerencia de porciones para el día.',
    tags: ['demanda', 'prediccion', 'stock', 'porciones', 'ventas'],
    icon: TrendingUp,
  },
  {
    id: 'plano',
    title: 'Plano de mesas en 3D y códigos QR',
    description: 'Organiza las mesas en el plano 3D y genera sus códigos QR desde el panel.',
    tags: ['plano', 'mesas', '3d', 'qr'],
    icon: Box,
  },
  {
    id: 'equipo',
    title: 'Gestión del equipo y sus accesos',
    description: 'Invita al personal y asígnale el rol de administrador, mesero, cocina o caja. Cada persona entra solo a su panel.',
    tags: ['equipo', 'personal', 'roles', 'accesos', 'administrador'],
    icon: Users,
  },
  {
    id: 'calificacion',
    title: 'Calificación de la atención',
    description: 'El cliente puede calificar la atención que recibió en el restaurante.',
    tags: ['calificar', 'calificacion', 'opiniones', 'atencion', 'cliente'],
    icon: Star,
  },
  {
    id: 'reconexion',
    title: 'Recuperación al volver la conexión',
    description: 'Si se corta la señal, la pantalla conserva lo último que mostró y se actualiza sola al volver. Si reintentas, el pedido no se duplica.',
    tags: ['internet', 'conexion', 'sin internet', 'reintento', 'senal'],
    icon: WifiOff,
  },
  {
    id: 'toqui',
    title: 'Toqui, tu asistente con IA',
    description: 'Responde preguntas sobre tu restaurante, ayuda a meseros y cocina con la voz, y lee capturas de Yape y Plin para caja.',
    tags: ['toqui', 'ia', 'asistente', 'voz', 'captura', 'dashboard'],
    icon: Brain,
  },
  {
    id: 'inventario',
    title: 'Inventario conectado a la carta',
    description: 'Descuenta insumos por cada plato vendido y avisa cuando algo se acaba.',
    tags: ['inventario', 'insumos', 'stock', 'almacen'],
    icon: Package,
    comingSoon: true,
  },
  {
    id: 'division-cuenta',
    title: 'División de cuenta',
    description: 'Repartir el importe de una cuenta entre varias personas.',
    tags: ['dividir', 'cuenta', 'pagar', 'partes'],
    icon: SplitSquareHorizontal,
    comingSoon: true,
  },
  {
    id: 'propina',
    title: 'Propina digital',
    description: 'Dejar una propina al pagar.',
    tags: ['propina', 'mesero'],
    icon: CircleDollarSign,
    comingSoon: true,
  },
]

export const values: InfoItem[] = [
  {
    title: 'Sin comprar equipos',
    description: 'Funciona con el celular del cliente y cualquier equipo que ya tengas en cocina y caja.',
    icon: MonitorSmartphone,
  },
  {
    title: 'Listo en un día',
    description: 'Cargamos tu carta, imprimimos tus QR y capacitamos a tu equipo en una jornada.',
    icon: Zap,
  },
  {
    title: 'Pensado para MYPE',
    description: 'Precios en soles, sin contrato y con soporte cercano por WhatsApp.',
    icon: Wrench,
  },
  {
    title: 'El mesero como aliado',
    description: 'No reemplazamos personas: le quitamos el trámite para que dé un mejor trato.',
    icon: HandHeart,
  },
]

export const impactGoals: InfoItem[] = [
  {
    value: '< 2 min',
    title: 'Para hacer un pedido',
    description: 'Desde que el cliente se sienta hasta que su pedido llega a cocina.',
    icon: Timer,
  },
  {
    value: '-80%',
    title: 'Errores en pedidos',
    description: 'Reducción de platos equivocados frente a la comanda en papel.',
    icon: BadgeCheck,
  },
  {
    value: '+1',
    title: 'Rotación de mesas',
    description: 'Una rotación adicional por mesa durante la hora punta.',
    icon: RefreshCw,
  },
  {
    value: '< 10 min',
    title: 'Cierre de caja',
    description: 'Tiempo para cuadrar la caja al final del día.',
    icon: AlarmClock,
  },
  {
    value: '0',
    title: 'Pagos digitales sin revisión',
    description: 'La tarjeta se confirma desde el procesador. Para Yape y Plin, la IA lee la captura y caja confirma el pago.',
    icon: ShieldCheck,
  },
]

export type Plan = {
  name: string
  price: number
  tables: string
  featured?: boolean
  features: string[]
}

export const plans: Plan[] = [
  {
    name: 'Básico',
    price: 59,
    tables: 'Hasta 10 mesas',
    features: [
      'Carta QR sin app',
      'Pantalla de cocina',
      'Pago con Yape, Plin y tarjeta',
      'Soporte por WhatsApp',
    ],
  },
  {
    name: 'MYPE',
    price: 79,
    tables: 'Hasta 25 mesas',
    featured: true,
    features: [
      'Todo lo del plan Básico',
      'Panel del mesero',
      'Boletas electrónicas en modo de prueba por correo. La emisión ante SUNAT se activa al salir a producción.',
      'Panel del dueño',
    ],
  },
  {
    name: 'Plus',
    price: 119,
    tables: 'Más de 25 mesas',
    features: [
      'Todo lo del plan MYPE',
      'Soporte prioritario',
    ],
  },
]

export const faqs = [
  {
    q: '¿Necesito comprar equipos?',
    a: 'No. El comensal usa su propio celular y en cocina y caja puedes usar cualquier celular, tablet o computadora que ya tengas.',
  },
  {
    q: '¿El cliente debe descargar una app?',
    a: 'No. Solo escanea el QR de la mesa y la carta se abre en su navegador al instante.',
  },
  {
    q: '¿Qué pasa si se cae el internet?',
    a: 'La pantalla conserva lo último que mostró y se actualiza sola cuando vuelve la conexión. Si reintentas enviar un pedido, no se duplica.',
  },
  {
    q: '¿Y si un cliente no quiere usar el QR?',
    a: 'Con el modo mixto, el mesero toma el pedido desde su panel como siempre y llega a cocina igual de rápido.',
  },
  {
    q: '¿Cómo se confirman los pagos con Yape o Plin?',
    a: 'El cliente sube su captura, Toqui lee el monto y el número de operación, y caja confirma el pago con un toque. El sistema rechaza números de operación repetidos.',
  },
  {
    q: '¿Emite boletas SUNAT?',
    a: 'Hoy se generan boletas electrónicas en modo de prueba y se envían por correo. La emisión ante SUNAT se activa al salir a producción.',
  },
  {
    q: '¿Cuánto demora la puesta en marcha?',
    a: 'Un día. Cargamos tu carta, generamos los QR de tus mesas y capacitamos a tu equipo.',
  },
  {
    q: '¿Hay contrato?',
    a: 'No. Pagas mes a mes y puedes cancelar cuando quieras. Además, los primeros 30 días son gratis.',
  },
]

export const tableOptions = ['1 a 5', '6 a 10', '11 a 25', 'Más de 25']

export const odsInfo = {
  title: 'Trabajo decente y crecimiento económico',
  description:
    'AlToque apoya la productividad de las MYPE gastronómicas con tecnología accesible (meta 8.2) y facilita la organización del trabajo en el restaurante (meta 8.3).',
  icon: TrendingUp,
}
