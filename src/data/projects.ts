// Fuente única de los proyectos: la usan la lista, el detalle y la portada.
// `key` es el prefijo de las traducciones en src/scripts/i18n.ts (project.<key>.*).
import type { IconName } from "../components/Icon.astro";

export interface TeamMember {
  name: string;
  linkedin: string;
}

export interface Project {
  id: string;
  key: string;
  title: string;
  image: string;
  date: string;
  dateKey?: boolean;
  badge: string;
  badgeIcon: IconName;
  tone?: "award" | "work";
  group?: "work" | "argspace";
  cardStack: string[];
  stack: string[];
  siteUrl?: string;
  repoUrl?: string;
  cardLink: "site" | "repo";
  description: string;
  highlights: string[];
  video?: string;
  award?: string;
  work?: string;
  team?: TeamMember[];
}

export const projects: Project[] = [
  {
    id: "meetflow",
    key: "meetflow",
    title: "MEETFLOW",
    image: "MeetFlow",
    date: "OCTUBRE_2026",
    dateKey: true,
    badge: "EXPERIENCIA LABORAL · NO COUNTRY",
    badgeIcon: "briefcase",
    tone: "work",
    group: "work",
    cardStack: ["Next.js", "Tailwind", "Express", "Prisma", "PostgreSQL", "GetStream"],
    stack: ["Next.js", "Tailwind", "Express", "Prisma", "PostgreSQL", "GetStream"],
    siteUrl: "https://web-ruddy-mu-22.vercel.app",
    repoUrl: "https://github.com/No-Country-simulation/S08-26-equipo-5",
    cardLink: "site",
    work: "EXPERIENCIA LABORAL · NO COUNTRY",
    description:
      "MeetFlow es una app para crear y entrar a videollamadas, hecha en equipo durante la simulación laboral de No Country. El anfitrión abre una sala, comparte el enlace y aprueba a quien espera para entrar. Quien no tiene cuenta también puede unirse. El frontend está en Next.js y la API en Express, con Prisma y PostgreSQL. La llamada usa GetStream y la sala de espera avisa al anfitrión por Socket.IO.",
    highlights: [
      "Reunión inmediata o programada, con un código para unirse",
      "Sala de espera: el anfitrión aprueba el ingreso, con cuenta o como invitado",
      "Varios anfitriones, pantalla compartida, chat y reacciones",
      "Grabación local y un micrófono por cuenta",
      "Frontend en Vercel y API en Render, con Prisma sobre PostgreSQL",
    ],
  },
  {
    id: "achique",
    key: "achique",
    title: "ACHIQUE",
    image: "Achique",
    date: "NOVIEMBRE_2026",
    dateKey: true,
    badge: "1ER PUESTO — DESAFÍO FÚTBOL",
    badgeIcon: "trophy",
    tone: "award",
    group: "argspace",
    cardStack: ["Python", "Biblioteca estándar", "HMAC", "SHA-256", "Docker"],
    stack: ["Python", "Biblioteca estándar", "HMAC", "SHA-256", "Docker"],
    siteUrl: "https://achique-g8j6.onrender.com",
    repoUrl: "https://github.com/Maurezg7/achique",
    cardLink: "site",
    award: "1ER PUESTO — DESAFÍO FÚTBOL · HACKATHON ARGENTINA SPACE 2026",
    description:
      "Achique es una plataforma de órdenes de bloqueo en vivo contra el streaming pirata de fútbol, hecha para el Desafío Fútbol del Hackathon Argentina Space 2026. Durante un partido, cada stream pirata detectado llega como expediente con evidencia verificable a un juez de turno, que aprueba con un clic. La plataforma firma la orden en ese momento, la envía a cada proveedor en el tipo de bloqueo que acepta, sigue la confirmación, reintenta las que fallan y deja que los bloqueos por IP venzan solos al terminar el partido. Está escrita en Python con solo la biblioteca estándar y corre contra el simulador oficial del desafío.",
    highlights: [
      "Circuito completo: detección, expediente, juez de turno, proveedores, confirmación y vencimiento",
      "Sin daño colateral: si la IP es compartida o está detrás de un CDN, la orden se pide por dominio",
      "Evidencia verificable con SHA-256 y auditoría encadenada por hashes",
      "Firma solo el juez que inició sesión y sigue de turno; lo pendiente pasa al juez entrante",
      "Registro público de transparencia con todas las órdenes",
      "Partido final: 8 streams piratas detectados y 8 bloqueados, 0 sitios legítimos afectados, 2,3 minutos promedio de detección a bloqueo",
    ],
  },
  {
    id: "trasluz",
    key: "trasluz",
    title: "TRASLUZ",
    image: "Trasluz",
    date: "NOVIEMBRE_2026",
    dateKey: true,
    badge: "TRACK AVALANCHE",
    badgeIcon: "flag",
    group: "argspace",
    cardStack: ["Solidity", "React", "Vite", "Tailwind", "wagmi", "Avalanche eERC"],
    stack: ["Solidity", "React", "Vite", "Tailwind", "wagmi", "Avalanche eERC", "Groth16"],
    siteUrl: "https://trasluz-2av.pages.dev",
    repoUrl: "https://github.com/Maurezg7/trasluz",
    cardLink: "site",
    description:
      "Trasluz es liquidación B2B confidencial sobre Avalanche eERC, hecha para el track Avalanche del Hackathon Argentina Space 2026. Una empresa le paga a su proveedor contra entrega y el monto queda cifrado on-chain: nadie en el mercado ve cuánto se paga ni a quién. Un auditor designado tiene una ventana de solo lectura para descifrar y conciliar cada operación, y solo las entidades habilitadas operan el riel. Los contratos y circuitos oficiales de EncryptedERC se usan sin modificar.",
    highlights: [
      "Pago contra entrega con un vault eERC por obligación (clon EIP-1167)",
      "Montos cifrados on-chain: los eventos y los reverts no exponen cifras",
      "Portal del auditor 100% local: descifra, concilia y exporta a CSV",
      "Pruebas Groth16 generadas en un Web Worker, sin bloquear la interfaz",
      "Frontend en React con wagmi (EIP-6963), Vite y Tailwind",
      "Desplegado en Avalanche Fuji, con demo pública en Cloudflare Pages",
    ],
  },
  {
    id: "domesticpay",
    key: "domesticpay",
    title: "DOMESTICPAY",
    image: "DomesticPay",
    date: "DICIEMBRE_2026",
    dateKey: true,
    badge: "HACKATHON · STELLAR",
    badgeIcon: "globe",
    cardStack: ["Rust", "Soroban", "Stellar", "Next.js", "USDC", "Passkeys"],
    stack: ["Rust", "Soroban SDK 29", "Stellar", "USDC", "Next.js 16", "TypeScript", "WebAuthn / Passkeys", "OpenZeppelin Channels", "Vercel"],
    siteUrl: "https://domesticpay.vercel.app",
    repoUrl: "https://github.com/Maurezg7/domesticpay",
    cardLink: "site",
    description:
      "DomesticPay es un sistema de nómina para trabajadoras domésticas sobre Stellar, hecho para Stellar Hacks: Full Orbit. El empleador paga el salario en USDC y, en una sola transacción atómica de Soroban, el contrato salda cualquier adelanto abierto, deriva una parte al fondo de emergencia de la trabajadora y le envía el resto. Cada pago suma al historial on-chain, que se vuelve un pasaporte de crédito público y habilita adelantos sin interés que se repagan solos con el próximo salario.",
    highlights: [
      "Un pago, tres destinos y una transacción atómica: saldo del adelanto, fondo de emergencia y neto a la trabajadora",
      "Contrato en Rust con soroban-sdk 29: 65 tests y CI con rustfmt, clippy y build Wasm",
      "Pasaporte de crédito público de 0 a 1000 con tiers A–D, leído on-chain sin API keys ni permisos",
      "Adelantos sin interés que se descuentan automáticamente del siguiente salario",
      "Cuentas con passkey (WebAuthn) para la trabajadora, con relay que paga la comisión vía OpenZeppelin Channels",
      "App web en Next.js con Freighter, desplegada en testnet con pagos y adelantos verificables en stellar.expert",
    ],
  },
  {
    id: "dropi-copilot",
    key: "dropi-copilot",
    title: "DROPI COPILOT",
    image: "DropiCopilot",
    date: "DICIEMBRE_2026",
    dateKey: true,
    badge: "HACKATHON · DROPI",
    badgeIcon: "sparkles",
    cardStack: ["HTML", "JavaScript", "Claude", "CSV"],
    stack: ["HTML", "CSS", "JavaScript", "Claude", "Anthropic API", "localStorage", "CSV"],
    siteUrl: "https://claude.ai/artifact/MUAezFQ1gka2EXo56DqS5T",
    repoUrl: "https://github.com/Maurezg7/Dropi_Copilot",
    cardLink: "site",
    description:
      "Dropi Copilot es un copiloto para dropshipping contraentrega, hecho para el Hackathon de Dropi. Claude escribe el copy de venta para TikTok, Facebook y WhatsApp y prepara el mensaje y guion de llamada, mientras un puntaje de riesgo con reglas fijas y visibles indica qué pedidos conviene llamar antes de despachar. La app cabe en un solo archivo HTML, sin CDN ni dependencias, permite importar pedidos desde CSV y admite una ficha propia de producto.",
    highlights: [
      "Generador de copy para TikTok, Facebook y WhatsApp con Claude, sin inventar características ni garantías",
      "Riesgo de devolución con reglas fijas y visibles: alto (≥ 60), medio (35–59) y bajo (< 35)",
      "Mensaje de WhatsApp y guion de llamada para pedidos de riesgo alto y medio",
      "Importa pedidos desde CSV y permite probar con una ficha propia de producto",
      "Un solo archivo HTML sin CDN: corre como Artifact de Claude o en local con API key",
      "Catálogo y pedidos de ejemplo; el MCP de Dropi queda pendiente",
    ],
  },
  {
    id: "tein",
    key: "tein",
    title: "TEIN",
    image: "Tein",
    date: "DICIEMBRE_2026",
    dateKey: true,
    badge: "APP NATIVA · RUST",
    badgeIcon: "cpu",
    cardStack: ["Rust", "Slint", "Rodio", "Lofty", "Android", "Desktop"],
    stack: ["Rust", "Slint", "Rodio", "Lofty", "Android", "Windows", "Linux", "FreeBSD"],
    siteUrl: "https://maurezg7.github.io/Tein/",
    repoUrl: "https://github.com/Maurezg7/Tein",
    cardLink: "site",
    video: "/portfolio/video/tein-promo.mp4",
    description:
      "Tein es un reproductor de música nativo y multiplataforma escrito en Rust, sin Electron ni WebView, disponible para Android (8.0 a 15, 32 y 64 bits), Windows, Linux y FreeBSD. Reúne tu biblioteca local, un buscador por plataforma y descargas en una sola app liviana (APK universal de 22,3 MB), sin cuentas, sin anuncios ni rastreo. Incluye ecualizador de 10 bandas, visualizador FFT conectado al audio real, letras sincronizadas (.lrc), 69 diseños integrados e importación de skins .wsz de Winamp.",
    highlights: [
      "Núcleo nativo en Rust con Slint UI, Rodio (audio) y Lofty (etiquetas y portadas), sin Electron ni WebView",
      "Multiplataforma real: APK universal de Android (ARM 32 y 64 bits), Windows x64, paquetes Linux (.deb, .rpm, Arch, Void) y FreeBSD",
      "Ecualizador de 10 bandas + preamp con 10 presets, crossfade, velocidad, balance L/R y temporizador de apagado",
      "Visualizador FFT en vivo y osciloscopio conectados al audio, letras sincronizadas (.lrc) y widget de Android",
      "69 diseños integrados (incluidos Winamp, Frutiger Aero y temáticos) + importación de skins .wsz de Winamp",
      "Búsqueda y descarga multiplataforma desde YouTube, SoundCloud, Audius, Spotify y Apple Music directo a tu biblioteca offline",
    ],
  },
  {
    id: "sem-salta",
    key: "sem",
    title: "SEM SALTA",
    image: "SEM",
    date: "MAYO_2026",
    dateKey: true,
    badge: "2DO PUESTO — HACKATHON PUNATECH",
    badgeIcon: "trophy",
    tone: "award",
    cardStack: ["NestJs", "React", "Vite", "Tailwind", "MercadoPago", "PostgreSQL"],
    stack: ["NestJs", "React", "Vite", "Tailwind", "MercadoPago", "PostgreSQL"],
    siteUrl: "https://parki-pay.vercel.app/",
    cardLink: "site",
    award: "2DO PUESTO — HACKATHON PUNATECH",
    description:
      "SEM Salta es un sistema de estacionamiento medido que permite a los usuarios pagar por tiempo de estacionamiento de forma digital. Integra MercadoPago como pasarela de pago y cuenta con un panel de administración para gestionar zonas, tarifas y usuarios. Desarrollado para la Municipalidad de Salta y premiado con el 2do puesto en el Hackathon PunaTech.",
    highlights: [
      "Integración con MercadoPago",
      "Panel de administración",
      "Backend con NestJS y PostgreSQL",
      "Frontend con React + Vite + Tailwind",
      "Despliegue en Vercel",
    ],
    team: [
      { name: "Esteban Ardaya", linkedin: "https://www.linkedin.com/in/esteban-ardaya-aa4040266/" },
      { name: "Leonel Morales", linkedin: "https://www.linkedin.com/in/leonel-tomas-ezequiel-morales-595688256/" },
    ],
  },
  {
    id: "dengue-centinela",
    key: "dengue-centinela",
    title: "DENGUE CENTINELA",
    image: "DengueCentinela",
    date: "2026",
    dateKey: true,
    badge: "HACKATHON · SALUD PÚBLICA",
    badgeIcon: "shield",
    cardStack: ["React", "TanStack", "Express", "Prisma", "PostgreSQL", "Docker"],
    stack: ["React 19", "TanStack Start", "Tailwind", "Leaflet", "Express", "Prisma", "PostgreSQL", "Docker"],
    siteUrl: "https://app.dengue-centinela.workers.dev",
    repoUrl: "https://github.com/EstebanNahuelok/dengue-centinela",
    cardLink: "site",
    description:
      "Dengue Centinela es detección temprana y mapeo de riesgo de dengue en la ciudad de Salta. Las personas reportan síntomas o criaderos por WhatsApp, una IA clasifica cada reporte, el sistema lo cruza con el clima y arma un score de riesgo por barrio en un mapa de calor. Es un monorepo con un backend en Express, Prisma y PostgreSQL y un frontend en React 19 con TanStack Start, Tailwind, Leaflet y H3. La app está desplegada en Cloudflare Workers.",
    highlights: [
      "Reportes por WhatsApp con Twilio, clasificados con IA",
      "Score de riesgo por barrio cruzado con datos del clima",
      "Mapa de calor con Leaflet y hexágonos H3",
      "React 19 con TanStack Start (Router + SSR) y Tailwind",
      "Express y Prisma sobre PostgreSQL (Neon), con Docker Compose como respaldo local",
      "Modo mock en el frontend para trabajar sin el backend",
    ],
  },
  {
    id: "cazatalentos",
    key: "cazatalentos",
    title: "CAZATALENTOS",
    image: "Cazatalentos",
    date: "OCTUBRE_2026",
    dateKey: true,
    badge: "HACKATHON · MONAD",
    badgeIcon: "cube",
    cardStack: ["Solidity", "React", "NestJS", "Prisma", "PostgreSQL", "Monad"],
    stack: ["Solidity", "React", "TypeScript", "NestJS", "Prisma", "PostgreSQL", "wagmi", "Monad"],
    siteUrl: "https://cazatalentos.vercel.app/",
    repoUrl: "https://github.com/Maurezg7/cazatalentos",
    cardLink: "site",
    description:
      "Cazatalentos es el registro público de quién creyó primero en un artista. Los primeros seguidores firman on-chain y, si el artista triunfa, se reparten un pozo de recompensa según qué tan temprano apostaron. Es un monorepo hecho para el hackathon de Monad: un contrato inmutable en Solidity sin admin ni proxy, una app web en React con login por billetera y una API en NestJS con Prisma y PostgreSQL.",
    highlights: [
      "Contrato inmutable en Solidity: sin proxy, sin owner, sin admin, con más de 87 tests y 6 invariantes",
      "Protección de los pioneros contra la dilución: el peso se calcula con un snapshot de costo O(1)",
      "Pagos por retiro (pull payments) y reglas de aprobación estrictas con quórum del 20%",
      "App web en React con login por billetera (Privy, wagmi, viem)",
      "API en NestJS sobre Fastify con Prisma, límite de peticiones y logs estructurados",
      "Desplegado en Monad Testnet, con decisiones técnicas documentadas",
    ],
  },
  {
    id: "estelares",
    key: "estelares",
    title: "ESTELARES",
    image: "Estelares",
    date: "SEPTIEMBRE_2026",
    dateKey: true,
    badge: "HACKATHON · ARGENTINA CHALLENGE",
    badgeIcon: "star",
    cardStack: ["React", "Vite", "Tailwind", "Stellar", "Freighter", "Django"],
    stack: ["React", "Vite", "Tailwind", "Stellar", "Freighter", "Django"],
    siteUrl: "https://frontend-estellares.vercel.app/",
    cardLink: "site",
    description:
      "Estelares es una app de remesas sobre Stellar testnet, hecha para el Argentina Challenge. Permite enviar plata que llega en segundos, recibir con un QR, juntar un pool con la comunidad y armar una caja familiar. La clave nunca sale de Freighter: la firma queda en la billetera.",
    highlights: [
      "Pagos en Horizon testnet con la firma siempre en Freighter",
      "Recepción con QR",
      "Pool comunitario: vault on-chain y leaderboard leído del contrato",
      "Caja familiar con multisig nativo de Stellar y roles de depósito y retiro",
      "Swap referencial entre XLM, USDC y EURC",
      "Backend en Django para los módulos de producto",
    ],
  },
  {
    id: "invoice",
    key: "invoice",
    title: "INVOICE",
    image: "Invoice",
    date: "AGOSTO_2026",
    dateKey: true,
    badge: "HACKATHON · ALEPH",
    badgeIcon: "file",
    cardStack: ["React", "Vite", "TypeScript", "Express", "QVAC"],
    stack: ["React", "Vite", "TypeScript", "Express", "QVAC"],
    repoUrl: "https://github.com/leitolml1/invoice",
    cardLink: "repo",
    description:
      "INVOICE reconcilia una factura contra su orden de compra y explica cada diferencia, con todo el procesamiento en la máquina local. El frontend en React y Vite envía el documento a un backend en Express que extrae PDF o imágenes y los compara con reglas determinísticas y una capa semántica on-device usando QVAC. Nada se sube a la nube. Desarrollado para el Aleph Hackathon.",
    highlights: [
      "Subida de PDF e imágenes y extracción local con OCR",
      "Comparación contra la orden de compra en el mismo equipo",
      "Inferencia on-device con QVAC, sin API keys ni costo por token",
      "Cada discrepancia queda explicada, con marca de revisión manual",
      "Historial de la sesión en el frontend",
    ],
  },
  {
    id: "agrocentinela",
    key: "agrocentinela",
    title: "AGROCENTINELA",
    image: "AgroCentinela",
    date: "2026",
    badge: "HACKATHON · KIRO + AWS",
    badgeIcon: "signal",
    cardStack: ["React", "Vite", "TypeScript", "PWA", "NestJs", "AWS Lambda", "DynamoDB", "Zod", "AWS SAM"],
    stack: ["React", "Vite", "TypeScript", "PWA", "NestJs", "AWS Lambda", "DynamoDB", "Zod", "AWS SAM"],
    siteUrl: "https://agrocentinela.netlify.app",
    repoUrl: "https://github.com/Maurezg7/AgroCentinela",
    cardLink: "site",
    description:
      "PWA de alertas agroclimáticas offline-first para productores del Noroeste Argentino, desarrollada para el Hackathon Kiro + AWS de Código Facilito. Evalúa riesgo de helada y estrés hídrico y entrega alertas accionables. El modo offline es el caso normal, no el plan B: funciona 100% sin señal y sincroniza sola al recuperar conexión.",
    highlights: [
      "Arquitectura offline-first real: Service Worker + Background Sync + IndexedDB",
      "Motor de IA en tres capas con fallback: nube (Amazon Bedrock), on-device (Prompt API) y motor de reglas determinístico como garantía",
      "8 APIs del navegador con propósito real (Geolocation, getUserMedia, Canvas, Web Push, Network Information, entre otras)",
      "Web Push end-to-end con VAPID",
      "Diagnóstico de hojas por foto con análisis de histograma en canvas, procesado on-device",
    ],
  },
  {
    id: "yieldvault",
    key: "yieldvault",
    title: "YIELDVAULT",
    image: "CasperYield",
    date: "2026",
    badge: "BUILDATHON · CASPER",
    badgeIcon: "lock",
    cardStack: ["Rust", "Odra Framework", "Casper Network", "Smart Contracts"],
    stack: ["Rust", "Odra Framework", "Casper Network", "Smart Contracts"],
    siteUrl: "https://casper-yield-agent.vercel.app",
    repoUrl: "https://github.com/EstebanNahuelok/casper-yield-agent",
    cardLink: "site",
    description:
      "Agente autónomo de yield farming sobre Casper, construido durante el Casper Agentic Buildathon con el rol de Smart Contracts Lead. Smart contract en Rust sobre el framework Odra, desplegado y verificable en Casper Testnet, que registra las decisiones del agente on-chain para auditoría.",
    highlights: [
      "Contrato en Rust/Odra (v2.7.2) desplegado y verificable en Casper Testnet",
      "Registro de acciones on-chain (log_action) para trazabilidad inmutable",
      "Función execute_swap como núcleo del rebalanceo y depósito que lee el valor vía attached_value() del contexto de ejecución",
      "Deploy resuelto tras diagnosticar y corregir una falla de out-of-gas (ajuste de 200 a 500 CSPR)",
    ],
  },
  {
    id: "hermes",
    key: "hermes",
    title: "HERMES",
    image: "hermes_presentation",
    date: "MARZO_2026",
    dateKey: true,
    badge: "FULL STACK · JAVA",
    badgeIcon: "server",
    cardStack: ["Java", "SpringBoot", "Angular", "SASS - SCSS", "Typescript", "PostgreSQL"],
    stack: ["Java", "SpringBoot", "Angular", "SASS - SCSS", "Typescript", "PostgreSQL"],
    siteUrl: "https://hermes-inky-two.vercel.app/",
    cardLink: "site",
    description:
      "Hermes es una plataforma de gestión y comunicación empresarial desarrollada con una arquitectura full-stack moderna. El backend fue construido con Java y Spring Boot, exponiendo una API REST segura con autenticación JWT. El frontend en Angular consume dicha API y ofrece una interfaz dinámica y responsiva.",
    highlights: [
      "Autenticación y autorización con JWT",
      "API REST documentada con Swagger",
      "Diseño responsivo con SASS/SCSS",
      "Base de datos relacional con PostgreSQL",
      "Despliegue en Vercel",
    ],
  },
  {
    id: "portfolio",
    key: "portfolio",
    title: "PORTFOLIO WEB",
    image: "Portfolio_Web",
    date: "MAYO_2026",
    dateKey: true,
    badge: "ASTRO · ESTE SITIO",
    badgeIcon: "window",
    cardStack: ["AstroJS", "TypeScript", "SASS - SCSS", "Three.js", "Blender"],
    stack: ["AstroJS", "TypeScript", "SASS - SCSS", "Three.js", "Blender", "Bun", "HTML5", "CSS3"],
    siteUrl: "https://maurezg7.github.io/portfolio/",
    cardLink: "site",
    description:
      "Portfolio personal con estética retro mecha, hecho con Astro y generación estática. Lo pilota NODUS, un mecha modelado en Blender que se puede inspeccionar en 3D con Three.js. Presenta proyectos, habilidades y contacto en español e inglés, y carga rápido incluso en celulares modestos.",
    highlights: [
      "Generación estática con Astro y transiciones de vista nativas",
      "NODUS modelado en Blender: loop animado en video AV1 y visor 3D con Three.js que se descarga sólo si lo pedís",
      "Bilingüe (español e inglés) y responsivo, de un reloj a una pantalla 4K",
      "Liviano: todo el CSS va dentro del HTML y el JavaScript del inicio pesa unos 12 KB",
      "Respeta el movimiento reducido y el ahorro de datos",
      "Instalado y compilado con Bun, desplegado en GitHub Pages",
    ],
  },
];

export const projectById = (id: string) => projects.find((p) => p.id === id);
export const awardCount = projects.filter((p) => p.tone === "award").length;
