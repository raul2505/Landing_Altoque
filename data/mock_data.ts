import {
  AlarmClock,
  BadgeCheck,
  BarChart3,
  Bell,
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
    description: 'El comensal escanea el QR de su mesa, sin descargar nada.',
    icon: ScanLine,
  },
  {
    title: 'Pide',
    description: 'Elige sus platos, personaliza y marca alergias.',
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
}

export const slides: Slide[] = [
  {
    title: 'Vista del comensal',
    description: 'Carta digital con fotos y el pedido armado desde el celular.',
    image: '/images/vista-comensal.png',
    alt: 'Mockup de la carta digital de AlToque en un celular con platos peruanos',
  },
  {
    title: 'Vista del mesero',
    description: 'Panel de mesas con el estado de cada pedido en tiempo real.',
    image: '/images/vista-mesero.png',
    alt: 'Mockup del panel de mesas del mesero con estados por colores',
  },
  {
    title: 'Vista de cocina',
    description: 'Pedidos en pantalla, ordenados por llegada y con alergias visibles.',
    image: '/images/vista-cocina.png',
    alt: 'Mockup de la pantalla de cocina con comandas digitales y temporizadores',
  },
  {
    title: 'Vista del dueño',
    description: 'Ventas del día y métricas del restaurante desde el celular.',
    image: '/images/vista-dueno.png',
    alt: 'Mockup del panel del dueño con ventas del día y resumen de caja',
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
      'Pide apenas se sienta',
      'Sigue el estado de su pedido',
      'Modifica su pedido antes de pagar',
      'Paga con Yape desde la mesa',
      'Recibe su boleta de prueba por correo',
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
      'Confirmación de pedidos con un toque',
      'Rol de anfitrión, no de tomador de pedidos',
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
    description: 'El comensal abre la carta desde su navegador con solo escanear el QR de la mesa.',
    tags: ['qr', 'menu', 'carta', 'navegador', 'sin descarga'],
    icon: QrCode,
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
    title: 'Pantalla de cocina (KDS)',
    description: 'Los pedidos llegan al instante a una pantalla en cocina, ordenados por tiempo.',
    tags: ['cocina', 'kds', 'chef', 'comanda', 'pantalla', 'tiempo real'],
    icon: ChefHat,
  },
  {
    id: 'panel-mesero',
    title: 'Panel del mesero',
    description: 'Estado de todas las mesas y avisos cuando un plato está listo para servir.',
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
    id: 'stock-dia',
    title: 'Stock del día y platos agotados',
    description: 'El dueño fija cuántas porciones hay. Al acabarse, el plato se bloquea solo.',
    tags: ['stock del dia', 'agotado', 'stock', 'carta', 'porciones'],
    icon: CalendarDays,
  },
  {
    id: 'panel-dueno',
    title: 'Panel del dueño',
    description: 'Ventas, platos más pedidos y cierre de caja desde tu celular.',
    tags: ['dueno', 'ventas', 'reportes', 'caja', 'cierre', 'dashboard'],
    icon: BarChart3,
  },
  {
    id: 'reconexion',
    title: 'Recuperación al volver la conexión',
    description: 'Si se corta la señal, la pantalla conserva lo último que mostró y se actualiza sola al volver. Si reintentas, el pedido no se duplica.',
    tags: ['internet', 'conexion', 'sin internet', 'reintento', 'senal'],
    icon: WifiOff,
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
